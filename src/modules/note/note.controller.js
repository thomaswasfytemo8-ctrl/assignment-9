import { Router } from "express";
import { checkUserExist, getWithUser } from "../user/user.service.js";
import {
  createNote,
  deleteAllNotes,
  deleteNote,
  find,
  getAllNotes,
  getNote,
  replaceNote,
  updateAll,
  updateNote,
} from "./note.service.js";
import jwt from "jsonwebtoken";
import { getProfile } from "../user/user.service.js";
import { NotFoundException } from "../../common/index.js";
import { SYS_MASSEGE } from "../../common/index.js";
import mongoose from "mongoose";
const router = Router();

router.post("/", async (req, res, next) => {
  const { authorization } = req.headers;

  const payload = jwt.verify(authorization, "fkdjfdjvkvsdkjvnv"); // >> invalid signture
  console.log({ payload });

  const user = await getProfile({ _id: payload.sub }); // null | {}
  if (!user) throw new NotFoundException(SYS_MASSEGE.user.notFound);

  const { title, content } = req.body;
  const createdNote = await createNote({ title, content, userid: payload.sub });
  res.status(201).json({
    massege: "note created successfully",
    success: true,
    data: { createdNote },
  });
});

router.patch("/:id", async (req, res, next) => {
  const { authorization } = req.headers;
  const payload = jwt.verify(authorization, "fkdjfdjvkvsdkjvnv"); // >> invalid signture
  console.log({ payload });
  const { title, content } = req.body;
  let { id } = req.params;
  //   id = new mongoose.Types.ObjectId(id);
  //   req.params.id = mongoose.Types.ObjectId(req.params.id);
  console.log({ id, title, content });
  const updatedNote = await updateNote(
    { _id: id },
    { title, content },
    { new: true },
  );

  //   const updatedNote = await Note.findByIdAndUpdate({
  //       id: new mongoose.Types.ObjectId(id),
  //       title,
  //       content
  //   });
  return res.status(200).json({
    massege: "note updated successfully",
    success: true,
    data: { updatedNote },
  });
});

router.put("/replace/:id", async (req, res, next) => {
  const { noteId } = req.params;
  const { title, content } = req.body;

  let objectId;

  objectId = new mongoose.Types.ObjectId(noteId);

  const oldNote = await find(objectId);
  if (!oldNote) return res.status(404).json({ message: "Note not found" });

  if (oldNote.userId.toString() !== req.userId) {
    return res
      .status(403)
      .json({ message: "Forbidden: You cannot replace this note" });
  }

  const replacement = {
    _id: oldNote._id,
    userId: oldNote.userId,
    title,
    content,
    createdAt: oldNote.createdAt,
  };

  const replacedNote = await replaceNote({ _id: objectId }, replacement, {
    new: true,
  });

  return res
    .status(200)
    .json({ message: "Note replaced successfully", replacedNote });
});

router.patch("/update-all", async (req, res, next) => {
  const { authorization } = req.headers;
  const payload = jwt.verify(authorization, "fkdjfdjvkvsdkjvnv"); // >> invalid signture
  console.log({ payload });
  const { title } = req.body;
  // const result = await updateAll({ userId }, { $set: { title } });
  const result = await updateAll({}, { $set: { title: title } });

  res.json({
    success: true,
    message: "All notes  updated successfully",
    result,
  });
});

router.delete("/delete/:id", async (req, res, next) => {
  const { authorization } = req.headers;
  const payload = jwt.verify(authorization, "fkdjfdjvkvsdkjvnv"); // >> invalid signture
  console.log({ payload });

  const { id } = req.params;

  const note = await getNote({ _id: id });
  console.log(note);
  if (payload.sub != note.userid) throw new Error("you are not the owner");
  const deletedNote = await deleteNote({ _id: id });
  return res
    .status(200)
    .json({ massege: "note deleted duccesfully", deletedNote });
});

router.get("/get-all", async (req, res, next) => {
  const { authorization } = req.headers;
  const payload = jwt.verify(authorization, "fkdjfdjvkvsdkjvnv"); // >> invalid signture
  console.log({ payload });
  const allNotes = await getAllNotes();
  return res.status(200).json({ massege: "all notes", allNotes });
});

router.get("/get-by-id/:id", async (req, res, next) => {
  const { authorization } = req.headers;
  const payload = jwt.verify(authorization, "fkdjfdjvkvsdkjvnv"); // >> invalid signture
  console.log({ payload });
  const { id } = req.params;
  const note = await getNote({ _id: id });
  if (payload.sub != note.userid) throw new Error("you are not the owner");
  return res.status(200).json({ massege: "all notes", note });
});

router.get("/get-by-content", async (req, res, next) => {
  const { authorization } = req.headers;
  const payload = jwt.verify(authorization, "fkdjfdjvkvsdkjvnv"); // >> invalid signture
  console.log({ payload });
  const { content } = req.query;
  const note = await getNote({ content: content });
  if (!note) throw new Error("not found");
  if (payload.sub != note.userid) throw new Error("you are not the owner");
  return res.status(200).json({ massege: "all notes", note });
});

router.get("/get-with-user", async (req, res, next) => {
  const { authorization } = req.headers;
  const payload = jwt.verify(authorization, "fkdjfdjvkvsdkjvnv"); // >> invalid signture
  console.log({ payload });

  const note = await getWithUser({});

  return res.status(200).json({ massege: "all notes", note });
});

router.delete("/delete-all", async (req, res, next) => {
  const { authorization } = req.headers;
  const payload = jwt.verify(authorization, "fkdjfdjvkvsdkjvnv"); // >> invalid signture
  console.log({ payload });

  const deletedNote = await deleteAllNotes();
  return res
    .status(200)
    .json({ massege: "note deleted duccesfully", deletedNote });
});
export default router;