import { Schema, Document, Types } from "mongoose";
import { db2Connection } from "../../config/databse";

export interface IOrganization extends Document {
  orgName: string;
  users: Types.ObjectId[]; // Array of User ObjectIds
  createdAt: Date;
  updatedAt: Date;

  addUser(userId: Types.ObjectId): Promise<IOrganization>;
  removeUser(userId: Types.ObjectId): Promise<IOrganization>;
}

const OrganizationSchema: Schema = new Schema(
  {
    orgName: {
      type: String,
      required: [true, "Organization name is required"],
      trim: true,
      unique: true,
      minlength: [2, "Organization name must be at least 2 characters"],
      maxlength: [100, "Organization name cannot exceed 100 characters"],
    },
    users: [
      {
        type: Schema.Types.ObjectId,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes
OrganizationSchema.index({ orgName: 1 });
OrganizationSchema.index({ users: 1 });
OrganizationSchema.index({ createdAt: -1 });

// Instance methods
OrganizationSchema.methods.addUser = function (userId: Types.ObjectId) {
  if (!this.users.includes(userId)) {
    this.users.push(userId);
    return this.save();
  }
  return Promise.resolve(this);
};

OrganizationSchema.methods.removeUser = function (userId: Types.ObjectId) {
  this.users = this.users.filter((id: Types.ObjectId) => !id.equals(userId));
  return this.save();
};

export const OrganizationDb2 = db2Connection.model<IOrganization>(
  "Organization",
  OrganizationSchema
);
