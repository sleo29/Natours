const Review = require('./../models/reviewModel');
const APIFeatures = require('../utils/apiFeatures');
const catchAsync = require('./../utils/catchAsync');
// const AppError = require('./../utils/appError');

exports.getAllReviews = catchAsync(async (req, res, next) => {
  const features = new APIFeatures(Review.find(), req.query)
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const reviews = await features.query;
  res.status(200).json({
    status: 'success',
    results: reviews.length,
    data: {
      reviews,
    },
  });
});

exports.createReview = catchAsync(async (req, res, next) => {
  if (!req.body.tour) req.body.tour = req.params.tourId;
  const reviewData = {
    review: req.body.review,
    rating: req.body.rating,
    tour: req.body.tour,
    user: req.user._id,
  };
  const review = await Review.create(reviewData);
  res.status(201).json({
    status: 'success',
    data: {
      review,
    },
  });
});
