/**
 * Contact Form API Endpoint for Vercel
 * 
 * วิธีใช้:
 * 1. Deploy ไป Vercel
 * 2. ตั้งค่า Environment Variables ใน Vercel Dashboard
 * 3. API จะอยู่ที่: https://your-domain.vercel.app/api/contact
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // ตรวจสอบ method (ต้องเป็น POST)
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    // อ่านข้อมูลจาก request body
    const { firstName, lastName, email, phone, projectType, message } = req.body;

    // Validate
    const errors: string[] = [];
    if (!firstName || !firstName.trim()) errors.push('First name is required');
    if (!lastName || !lastName.trim()) errors.push('Last name is required');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Valid email is required');
    }
    if (!message || !message.trim()) errors.push('Message is required');

    if (errors.length > 0) {
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    // เตรียมข้อมูลสำหรับ Supabase
    const data = {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone?.trim() || null,
      project_type: projectType?.trim() || null,
      message: message.trim(),
      user_agent: req.headers['user-agent'] || '',
      ip_address: (req.headers['x-forwarded-for'] as string)?.split(',')[0] || 
                   req.socket.remoteAddress || ''
    };

    // บันทึกลง Supabase
    const { error } = await supabase
      .from('contacts')
      .insert([data]);

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ 
        error: 'Database error', 
        detail: error.message 
      });
    }

    

    // สำเร็จ
    return res.status(200).json({ 
      success: true, 
      message: 'Contact form submitted successfully' 
    });

  } catch (error: any) {
    console.error('API error:', error);
    return res.status(500).json({ 
      error: 'Internal server error', 
      detail: error.message 
    });
  }
}

