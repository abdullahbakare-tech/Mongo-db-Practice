const connect = require("./db");

const runDatabaseQueries = async () => {
  const db = await connect();
  const movies = db.collection("movies");

  // // Run this query, should get top 5 best rated movies on IMDB
  // const topMovies = await movies
  //   .find({ "imdb.rating": { $gt: 8.0 } })
  //   .project({ title: 1, year: 1, "imdb.rating": 1 })
  //   .sort({ "imdb.rating": -1 })
  //   .limit(5)
  //   .toArray();

  // console.log("Top Rated Movies:", topMovies);

  // //insert queries here to test them//
  // //query all of the George Lucas Movies//

  // //const lucasMovies = await movies.find({directors:"George Lucas"}).toArray();
  // //console.log("George Lucas Movies", lucasMovies)

  // const chrisNolanMovies = await movies
  //   .find({ directors: "Christopher Nolan" })
  //   .toArray();
  // console.log("Christopher Nolan: ", chrisNolanMovies);

  // //Find all movies that include the genre "Action" and sort (descending) them by year.
  // const actionGenre = await movies
  //   .find({ genres: "Action" })
  //   .sort({ year: -1 })
  //   .toArray();

  // console.log("Genres: ", actionGenre);

  // //Find movies with IMDB rating greater than 8 and return only the title and IMDB information
  // const ratingIMDB = await movies
  //   .find({ "imdb.rating": { $gt: 8 } })
  //   .project({ title: 1, imdb: 1, _id: 0 })
  //   .toArray();

  // console.log(ratingIMDB);

  // //Find movies that starred both "Tom Hanks" and "Tim Allen"
  // const starredActors = await movies
  //   .find({ $or: [{ cast: "Tom Hanks" }, { cast: "Tim Allen" }] })
  //   .toArray();
  // console.log(starredActors);

  // //Find movies that starred both and only "Tom Hanks" and "Tim Allen"
  // const exclusiveActors = await movies
  //   .find({
  //     cast: {
  //       $all: ["Tom Hanks", "Tim Allen"],
  //       $size: 2,
  //     },
  //   })
  //   .toArray();
  // console.log(exclusiveActors);

  //Find comedy movies that are directed by Steven Spielberg
  // const comedyMovies = await movies
  //   .find({
  //     genres: "Comedy",
  //     directors: "Steven Spielberg",
  //   })
  //   .toArray();
  // console.log(comedyMovies);

  //Add a new field "available_on" with the value "Sflix" to "The Matrix".
  // const updateResult = await movies.updateOne(
  //   { title: "The Matrix" },
  //   { $set: { available_on: "Sflix" } },
  // );
  // console.log(updateResult);

  // // Increment the metacritic of "The Matrix" by 1.
  // const increment = await movies.updateOne(
  //   { title: "The Matrix" },
  //   { $inc: { metacritic: 1 } },
  // );
  // console.log(increment);

  // //Add a new genre "Gen Z" to all movies released in the year 1997.
  // const newGenre = await movies.updateMany(
  //   { year: 1997 },
  //   { $addToSet: { genres: "Gen Z" } },
  // );
  // console.log(newGenre);

  //Increase IMDb rating by 1 for all movies with a rating less than 5.
  // const updateResult = await movies.updateMany(
  //   { "imdb.rating": { $lt: 5 } },
  //   { $inc: { "imdb.rating": 1 } },
  // );

  // console.log(updateResult);

  const deleteCommentById = await comments.deleteOne({
    _id: new ObjectId("5a9427648b0beebeb69579e7"), // replace with a valid _id from your comments collection
  });
  console.log(deleteCommentById);

  const matrixMovie = await movies.findOne({ title: "The Matrix" });

if (matrixMovie) {
  const deleteMatrixComments = await comments.deleteMany({
    movie_id: matrixMovie._id
  });
  console.log(deleteMatrixComments);
}

const deleteMoviesNoGenres = await movies.deleteMany({
  $or: [
    { genres: { $exists: false } },
    { genres: null },
    { genres: { $size: 0 } }
  ]
});
console.log(deleteMoviesNoGenres);

const moviesPerYear = await movies
  .aggregate([
    { $match: { year: { $type: "number" } } }, // filters out occasional string years like "1981è" in sample_mflix
    {
      $group: {
        _id: "$year",
        totalMovies: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ])
  .toArray();

console.log(moviesPerYear);

const avgRatingByDirector = await movies
  .aggregate([
    { $match: { "imdb.rating": { $type: "number" }, directors: { $exists: true } } },
    { $unwind: "$directors" },
    {
      $group: {
        _id: "$directors",
        averageRating: { $avg: "$imdb.rating" }
      }
    },
    { $sort: { averageRating: -1 } }
  ])
  .toArray();

console.log(avgRatingByDirector);

  process.exit(0);
};

runDatabaseQueries();
