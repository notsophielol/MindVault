import OpenAI from 'openai';
import Note from '../models/Note';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function searchWithAI(query: string, userId: string, skip: number, limit: number) {
  try {
    // Get all notes for the user
    const notes = await Note.find({ author: userId })
      .populate('category', 'name color icon')
      .lean();

    if (notes.length === 0) {
      return {
        notes: [],
        pagination: {
          page: Math.floor(skip / limit) + 1,
          limit,
          total: 0,
          pages: 0
        }
      };
    }

    // Create embeddings for the search query
    const queryEmbedding = await createEmbedding(query);

    // Calculate similarity scores for each note
    const notesWithScores = notes.map(note => {
      const similarity = calculateSimilarity(queryEmbedding, note.embedding || []);
      return { ...note, similarity };
    });

    // Sort by similarity score
    const sortedNotes = notesWithScores
      .sort((a, b) => b.similarity - a.similarity)
      .slice(skip, skip + limit);

    // Remove similarity score from final results
    const results = sortedNotes.map(({ similarity, ...note }) => note);

    return {
      notes: results,
      pagination: {
        page: Math.floor(skip / limit) + 1,
        limit,
        total: notes.length,
        pages: Math.ceil(notes.length / limit)
      }
    };
  } catch (error) {
    console.error('AI search error:', error);
    throw new Error('AI search failed');
  }
}

export async function generateNoteSummary(content: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that creates concise summaries of notes. Summarize the following content in 1-2 sentences, focusing on the main points.'
        },
        {
          role: 'user',
          content: content
        }
      ],
      max_tokens: 150,
      temperature: 0.3
    });

    return response.choices[0]?.message?.content?.trim() || '';
  } catch (error) {
    console.error('Summary generation error:', error);
    return '';
  }
}

export async function generateTags(content: string, title: string): Promise<string[]> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that generates relevant tags for notes. Generate 3-5 short, descriptive tags (single words or short phrases) based on the content. Return only the tags, separated by commas.'
        },
        {
          role: 'user',
          content: `Title: ${title}\n\nContent: ${content}`
        }
      ],
      max_tokens: 100,
      temperature: 0.3
    });

    const tagsText = response.choices[0]?.message?.content?.trim() || '';
    return tagsText.split(',').map(tag => tag.trim().toLowerCase()).filter(tag => tag.length > 0);
  } catch (error) {
    console.error('Tag generation error:', error);
    return [];
  }
}

export async function createEmbedding(text: string): Promise<number[]> {
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-ada-002',
      input: text
    });

    return response.data[0].embedding;
  } catch (error) {
    console.error('Embedding creation error:', error);
    throw new Error('Failed to create embedding');
  }
}

function calculateSimilarity(embedding1: number[], embedding2: number[]): number {
  if (embedding1.length !== embedding2.length) {
    return 0;
  }

  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;

  for (let i = 0; i < embedding1.length; i++) {
    dotProduct += embedding1[i] * embedding2[i];
    norm1 += embedding1[i] * embedding1[i];
    norm2 += embedding2[i] * embedding2[i];
  }

  const magnitude = Math.sqrt(norm1) * Math.sqrt(norm2);
  return magnitude === 0 ? 0 : dotProduct / magnitude;
}

export async function processNoteWithAI(noteId: string): Promise<void> {
  try {
    const note = await Note.findById(noteId);
    if (!note) return;

    // Generate summary if not exists
    if (!note.summary) {
      const summary = await generateNoteSummary(note.content);
      if (summary) {
        note.summary = summary;
      }
    }

    // Generate tags if none exist
    if (note.tags.length === 0) {
      const tags = await generateTags(note.content, note.title);
      if (tags.length > 0) {
        note.tags = tags;
      }
    }

    // Create embedding for AI search
    const embedding = await createEmbedding(`${note.title} ${note.content}`);
    note.embedding = embedding;

    await note.save();
  } catch (error) {
    console.error('AI processing error:', error);
  }
}
