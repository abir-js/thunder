import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 50,
      trim: true,
    },

    age: {
      type: Number,
      min: 0,
      max: 120,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    usage: {
      tokenUsed: {
        type: Number,
        default: 0,
      },

      tokenLimit: {
        type: Number,
        default: 10000,
      },

      resetAt: {
        type: Date,
        default: () => new Date(Date.now() + 5 * 60 * 60 * 1000), // 5 hours from now
      },

      totalTokenUsed: {
        type: Number,
        default: 0,
      },
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
