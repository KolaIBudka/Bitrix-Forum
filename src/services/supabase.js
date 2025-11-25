import { createClient } from '@supabase/supabase-js'

// ЗАМЕНИТЕ НА ВАШИ РЕАЛЬНЫЕ КЛЮЧИ С SUPABASE
const supabaseUrl = 'https://hmywlwvtfgxtnxnklskb.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhteXdsd3Z0Zmd4dG54bmtsc2tiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkxNzU2ODEsImV4cCI6MjA3NDc1MTY4MX0.uMgRaHa_y9aawstNJiwMeiCbustcZlSHVLNc2YuShso'

export const supabase = createClient(supabaseUrl, supabaseKey)