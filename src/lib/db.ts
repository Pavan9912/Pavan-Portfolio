import mysql from 'mysql2/promise';

export interface Submission {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
}

let pool: any = null;
let useSimulator = false;

// Mock database storage in memory for simulator fallback.
// Using a global variable ensures it persists across hot-reloads during local dev.
const globalForDb = global as unknown as {
  mockSubmissions: Submission[];
};

if (!globalForDb.mockSubmissions) {
  globalForDb.mockSubmissions = [
    {
      id: 1,
      name: "John Doe",
      email: "johndoe@example.com",
      phone: "+1234567890",
      subject: "Collaboration Opportunity",
      message: "Hey Pavan, I saw your Driver Drowsiness project and loved it! Let's talk about a potential freelance role.",
      created_at: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "janesmith@techcorp.com",
      phone: "+1987654321",
      subject: "ServiceNow Consultation",
      message: "Hello Pavan, we are looking for a ServiceNow Administrator with workflows knowledge. Please share your availability.",
      created_at: new Date(Date.now() - 3600000 * 5).toISOString()
    }
  ];
}

const isConfigured = 
  process.env.DB_HOST &&
  process.env.DB_USER &&
  process.env.DB_PASSWORD &&
  process.env.DB_NAME;

if (isConfigured) {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 5000,
    });
  } catch (err) {
    console.error('Failed to create MySQL pool, falling back to simulator:', err);
    useSimulator = true;
  }
} else {
  useSimulator = true;
}

export async function initDb() {
  if (useSimulator || !pool) {
    return;
  }
  try {
    const conn = await pool.getConnection();
    await conn.query(`
      CREATE TABLE IF NOT EXISTS contact_submissions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        subject VARCHAR(255),
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    conn.release();
  } catch (err) {
    console.error('Error initializing database, switching to simulator:', err);
    useSimulator = true;
  }
}

export async function addSubmission(submission: Omit<Submission, 'id' | 'created_at'>) {
  await initDb();

  if (useSimulator || !pool) {
    const newSub: Submission = {
      id: globalForDb.mockSubmissions.length > 0 
        ? Math.max(...globalForDb.mockSubmissions.map(s => s.id)) + 1 
        : 1,
      ...submission,
      created_at: new Date().toISOString(),
    };
    globalForDb.mockSubmissions.unshift(newSub); // Newest first
    console.log('Saved to simulator submissions database:', newSub);
    return newSub;
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO contact_submissions (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [submission.name, submission.email, submission.phone, submission.subject, submission.message]
    );
    return { 
      id: (result as any).insertId, 
      ...submission, 
      created_at: new Date().toISOString() 
    };
  } catch (err) {
    console.error('Error adding submission to MySQL, attempting simulator insert:', err);
    // Fallback on write failure
    const newSub: Submission = {
      id: globalForDb.mockSubmissions.length > 0 
        ? Math.max(...globalForDb.mockSubmissions.map(s => s.id)) + 1 
        : 1,
      ...submission,
      created_at: new Date().toISOString(),
    };
    globalForDb.mockSubmissions.unshift(newSub);
    return newSub;
  }
}

export async function getSubmissions() {
  await initDb();
  if (useSimulator || !pool) {
    return [...globalForDb.mockSubmissions];
  }
  try {
    const [rows] = await pool.query('SELECT * FROM contact_submissions ORDER BY id DESC');
    return rows as Submission[];
  } catch (err) {
    console.error('Error fetching submissions from MySQL, falling back to simulator:', err);
    return [...globalForDb.mockSubmissions];
  }
}

export async function deleteSubmission(id: number) {
  await initDb();
  if (useSimulator || !pool) {
    const index = globalForDb.mockSubmissions.findIndex((s) => s.id === id);
    if (index !== -1) {
      globalForDb.mockSubmissions.splice(index, 1);
      return true;
    }
    return false;
  }
  try {
    const [result] = await pool.query('DELETE FROM contact_submissions WHERE id = ?', [id]);
    return (result as any).affectedRows > 0;
  } catch (err) {
    console.error('Error deleting submission from MySQL, attempting simulator deletion:', err);
    const index = globalForDb.mockSubmissions.findIndex((s) => s.id === id);
    if (index !== -1) {
      globalForDb.mockSubmissions.splice(index, 1);
      return true;
    }
    return false;
  }
}
