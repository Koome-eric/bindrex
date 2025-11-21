import mongoose, { Schema, Document as MongooseDocument } from 'mongoose';

export interface IDocument extends MongooseDocument {
  ownerId: string;
  name: string;
  size: number;
  type: string;
  url: string;
  folderId?: mongoose.Types.ObjectId;
  isFavorite: boolean;
  isTrashed: boolean;
  expiresAt?: Date;
  tags: string[];
}

const DocumentSchema: Schema = new Schema({
  ownerId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  size: { type: Number, required: true },
  type: { type: String, required: true },
  url: { type: String, required: true },
  folderId: { type: Schema.Types.ObjectId, ref: 'Folder', index: true },
  isFavorite: { type: Boolean, default: false },
  isTrashed: { type: Boolean, default: false },
  expiresAt: { type: Date },
  tags: [{ type: String }],
}, {
  timestamps: true,
});

export default mongoose.models.Document || mongoose.model<IDocument>('Document', DocumentSchema);
