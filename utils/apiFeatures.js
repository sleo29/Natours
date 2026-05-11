class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }
  filter() {
    const queryObj = { ...this.queryString };
    const excludeFields = ['page', 'sort', 'limit', 'fields'];
    excludeFields.forEach((el) => delete queryObj[el]);
    // console.log(req.query, queryObj);
    //Advaned Filtering
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);
    // console.log(JSON.parse(queryStr));
    //Experiment
    // let parsedQuery = JSON.parse(queryStr);
    // if (parsedQuery.duration) {
    //   for (let key in parsedQuery.duration) {
    //     parsedQuery.duration[key] = Number(parsedQuery.duration[key]);
    //   }
    // }

    //
    //  let query = Tour.find(JSON.parse(queryStr));
    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }
  sort() {
    if (this.queryString.sort) {
      let sortBy;

      if (Array.isArray(this.queryString.sort)) {
        // case: ?sort=duration&sort=price
        sortBy = this.queryString.sort.join(' ');
      } else {
        // case: ?sort=duration,price
        sortBy = this.queryString.sort.split(',').join(' ');
      }

      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('_id');
    }

    return this;
  }
  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v');
    }
    return this;
  }
  paginate() {
    const page = +this.queryString.page || 1;
    const limit = +this.queryString.limit || 100;
    const skip = (page - 1) * limit;
    this.query = this.query.skip(skip).limit(limit);
    // if (this.queryString.page) {
    //   const numTours = await Tour.countDocuments();
    //   if (skip >= numTours) throw new Error(`This page does not exist`);
    // }
    return this;
  }
}
module.exports = APIFeatures;
