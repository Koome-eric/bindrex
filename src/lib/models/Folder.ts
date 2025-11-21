import mongoose, { Schema, Document as MongooseDocument } from 'mongoose';

export interface IFolder extends MongooseDocument {
  ownerId: string;
  name: string;
  parentId?: mongoose.Types.ObjectId;
  isTrashed: boolean;
}

const FolderSchema: Schema = new Schema({
  ownerId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  parentId: { type: Schema.Types.ObjectId, ref: 'Folder', default: null, index: true },
  isTrashed: { type: Boolean, default: false },
}, {
  timestamps: true,
});

export default mongoose.models.Folder || mongoose.model<IFolder>('Folder', FolderSchema);
