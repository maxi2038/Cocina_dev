import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://edxdczrxfloxgwwetxdg.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVkeGRjenJ4ZmxveGd3d2V0eGRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzc2NzE5NTksImV4cCI6MjA1MzI0Nzk1OX0.sb_publishable_ncHKtzroHlifroC-f4nw_WAATMSdN-fHQOKCVDiRmwY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
