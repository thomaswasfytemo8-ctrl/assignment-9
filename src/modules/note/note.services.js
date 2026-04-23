import { noteRepository } from "../../DB/index.js";

export const createNote = async (noteData) => {
  return await noteRepository.create(noteData);
};

export const updateNote = async (filter, update, options = {}) => {
  return await noteRepository.update(filter, update, options);
};

export const replaceNote = async (filter, replacement, options = {}) => {
  return await noteRepository.replace(filter, replacement, options);
};

export const find = async (filter) => {
  return await noteRepository.getOne(filter);
};

export const deleteNote = async (filter) => {
  return await noteRepository.deleteOne(filter);
};

export const getNote = async (filter) => {
  return await noteRepository.getOne(filter);
};
export const getAllNotes = async (filter) => {
  return await noteRepository.getAll(filter);
};


export const deleteAllNotes = async (filter) => {
  return await noteRepository.deleteAll(filter);
};


export const updateAll = async (filter,update) =>{
  return await noteRepository.updateAll(filter)
}