import mongoose from 'mongoose';

const VaultItemSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  encryptedUsername: {
    type: String,
    required: true,
  },
  encryptedPassword: {
    type: String,
    required: true,
  },
  url: {
    type: String,
  },
  encryptedNotes: {
    type: String,
  },
}, {
  timestamps: true,
});

export default mongoose.models.VaultItem || mongoose.model('VaultItem', VaultItemSchema);
