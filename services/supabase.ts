
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ddtqqelqvcksektioeyz.supabase.co';
const supabaseKey = 'sb_publishable_nkKPrbr86wbCp37BOu9w3Q_FkwB-qIo';

export const supabase = createClient(supabaseUrl, supabaseKey);
