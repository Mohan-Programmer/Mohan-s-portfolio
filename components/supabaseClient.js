import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://mxmyhljyihrzcbwdmlew.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14bXlobGp5aWhyemNid2RtbGV3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcyMzU4ODUsImV4cCI6MjA3MjgxMTg4NX0.aPWN3ruSubFlgTqpzWJAc-g_al0OAZuNUAzxhCiipu8";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
