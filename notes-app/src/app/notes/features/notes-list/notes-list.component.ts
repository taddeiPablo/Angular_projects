import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AfterViewInit, Component, inject } from '@angular/core';
import { AuthService } from '../../../auth/data-access/auth.service';
import { Router } from '@angular/router';
import { Note, NotesService } from '../../data-access/notes.service';

interface NoteForm {
  title: FormControl<string | null>,
  description: FormControl<string | null>
}


@Component({
  selector: 'app-notes-list.component',
  imports: [ReactiveFormsModule],
  templateUrl: './notes-list.component.html',
})
export default class NotesListComponent implements AfterViewInit {
  private _authService = inject(AuthService);
  private _router = inject(Router);
  public notesService = inject(NotesService);
  private _formbuilder = inject(FormBuilder);

  noteSelect: Note | null = null;

  form = this._formbuilder.group<NoteForm>({
    title: this._formbuilder.control(null, Validators.required),
    description: this._formbuilder.control(null)
  });

  async LogOut() {
    await this._authService.signOut();
    this._router.navigateByUrl('/auth/login');
  }

  ngAfterViewInit(){
    this.notesService.getAllNotes();
  }

  newNote() {
    if(this.form.invalid) return;

    if(this.noteSelect){
      this.notesService.updateNote({
        id: this.noteSelect.id,
        title: this.form.value.title ?? '',
        description: this.form.value.description ?? ''
      });
    }else{
      this.notesService.insertNote({
        title: this.form.value.title ?? '',
        description: this.form.value.description ?? ''
      });
    }
    this.cleanForm();
  }

  cleanForm(){
    this.noteSelect = null;
    this.form.reset();
  }

  editNote(note: Note){
    this.noteSelect = note;
    this.form.setValue({
      title: note.title,
      description: note.description
    });
  }

  deleteNote(note: Note){
    this.noteSelect = note;
    let respuesta = prompt("¿Deseas continuar? (s/n)");

    if (respuesta && respuesta.toLowerCase() === "s") {
      this.notesService.deleteNote(this.noteSelect.id);
    }
  }
}
