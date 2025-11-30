/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

export const api = {
  bookings: {
    create: { _name: "bookings:create" },
    getAll: { _name: "bookings:getAll" },
    getByStatus: { _name: "bookings:getByStatus" },
  },
  reviews: {
    create: { _name: "reviews:create" },
    getAll: { _name: "reviews:getAll" },
    getAverageRating: { _name: "reviews:getAverageRating" },
  },
  pillarPages: {
    getBySlug: { _name: "pillarPages:getBySlug" },
  },
  clusterPages: {
    getBySlug: { _name: "clusterPages:getBySlug" },
    getByPillar: { _name: "clusterPages:getByPillar" },
  },
}

export const internal = {}
