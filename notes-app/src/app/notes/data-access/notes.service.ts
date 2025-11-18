import { computed, inject, Injectable, signal } from '@angular/core';
import { SupabaseService } from '../../shared/data-access/supabase.service';
import { AuthService } from '../../auth/data-access/auth.service';

export interface Note{
  id: number;
  title: string;
  description: string | null;
  user_id: string;
}

interface NoteState{
  notes: Note[];
  loading: boolean;
  error: boolean;
}

@Injectable({providedIn: 'root'})
export class NotesService {
  private _supabaseClient = inject(SupabaseService).supabaseClient;
  private _authService = inject(AuthService);

  private _state = signal<NoteState>({
    notes: [],
    loading: false,
    error: false
  });

  notes = computed(() => this._state().notes);
  loading = computed(() => this._state().loading);
  error = computed(() => this._state().error);

  constructor() { }

  async getAllNotes() {
    try {
      this._state.update((state) => ({
        ...state,
        loading: true
      }));
      const { data } = await this._authService.session();
      const {data: data_notes, error } = await this._supabaseClient
                                                   .from('notes')
                                                   .select('*')
                                                   .eq("user_id", data.session?.user.id)
                                                   .returns<Note[]>();
      if(data_notes){
        this._state.update((state) => ({
        ...state,
        notes: data_notes
      }));
      }
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true
      }));
    }finally{
      this._state.update((state) => ({
        ...state,
        loading: false
      }));
    }
  }

  async insertNote(note: {title: string, description: string | null}){
    try {
        const { data } = await this._authService.session();
        const response = await this._supabaseClient.from('notes').insert({
          user_id: data.session?.user.id,
          title: note.title,
          description: note.description
        });
        this.getAllNotes();
    } catch (error) {
        console.log(error);
    }
  }

  async updateNote(note: {id: number, title: string, description: string | null}){
    try {
      //const { data } = await this._authService.session();
      const response = await this._supabaseClient.from('notes').update({
        ...note
      }).eq('id', note.id);
      this.getAllNotes();
    } catch (error) {
      console.log(error);
    }
  }

  async deleteNote(id: number){
    try {
      const response = await this._supabaseClient.from('notes').delete().eq('id', id);
      this.getAllNotes();
    } catch (error) {
      console.log(error);
    }
  }

}
