import { DBRepositoty } from "../../db.repository.js";
import {Note} from '../note/note.model.js'

export class NoteRepository extends DBRepositoty{
    constructor(){
        super(Note)
    }
}

export const noteRepository = new NoteRepository()