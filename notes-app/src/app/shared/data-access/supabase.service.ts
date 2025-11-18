import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment.development';

@Injectable({providedIn: 'root'})
export class SupabaseService {
  public supabaseClient: SupabaseClient;

  constructor() {
    this.supabaseClient = createClient(environment.supabase_url, environment.supabase_key);
  }
}
