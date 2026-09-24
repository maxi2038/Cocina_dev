import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://edxdczrxfloxgwwetxdg.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVkeGRjenJ4ZmxveGd3d2V0eGRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAyMDg1NDQsImV4cCI6MjEwNTc4NDU0NH0.AugLEdsQKDo8QgAmMmTxngvMweIm-CsxwO1QNcGhch0'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
