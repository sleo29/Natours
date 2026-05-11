const mongoose = require('mongoose');
const AppError = require('./../utils/appError');

const reviewSchema = new mongoose.Schema(
  {
    review: {
      type: String,
      required: [true, 'A review is required in a review'],
      trim: true,
      maxLength: [180, 'Maximum length is 180 characters'],
      minLength: [4, 'Minimum length is 4 characters'],
    },
    rating: {
      type: Number,
      required: [true, 'A rating is required for a review'],
      min: 1,
      max: 5,
    },
    tour: {
      type: mongoose.Schema.ObjectId,
      ref: 'Tour',
      required: [true, 'Review must belong to a tour'],
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Review must belong to a user'],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

reviewSchema.pre('save', async function () {
  const tour = await mongoose.model('Tour').findById(this.tour);
  if (!tour) throw new AppError('Please review a valid tour', 404);
});
reviewSchema.pre(/^find/, function () {
  //The commented section creates a roundabout of tour data in getTour because of the virtual populate
  //   this.populate({
  //     path: 'user',
  //     select: 'name photo',
  //   }).populate({
  //     path: 'tour',
  //     select: 'name',
  //   });
  this.populate({
    path: 'user',
    select: 'name photo',
  });
});

const Review = mongoose.model('Review', reviewSchema);
module.exports = Review;
