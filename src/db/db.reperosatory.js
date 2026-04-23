import { Note } from "./models/note/note.model.js";
import { User } from "./models/user/user.model.js";

export class DBRepositoty {
  nmodel;

  constructor(model) {
    this.nmodel = model;
  }

  async create(item) {
    const doc = new this.nmodel(item);
    return await doc.save();
  }

  async update(filter, update, options = {}) {
    return await this.nmodel.updateOne({filter}, update, options);
  
    
  }
  async replace(filter, replacment, options = {}) {
    return await this.nmodel.findOneAndReplace(filter, replacment, options);
  }

  async updateByEmail(filter, update, options = {}) {
    return await this.nmodel.updateOne(filter, update, options);
  }

  async getOne(filter, projection = {}, options = {}) {
    return await this.nmodel.findOne(filter, projection, options);
  }

  async getAll(filter, projection = {}, options = {}) {
    return await this.nmodel.find(filter, projection, options);
  }

  async getAllWithUser(filter, projection = {}, options = {}) {
    return await this.nmodel.findById(filter).populate({
      path: "userId",
      strictPopulate: false,
    });
  }

  async deleteOne(filter) {
    return await this.nmodel.deleteOne(filter);
  }
  async deleteAll(filter) {
    return await this.nmodel.deleteMany(filter);
  }
  async updateAll (filter,update) {
    return await this.nmodel.updateMany(filter,update)
  }
}