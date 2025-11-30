/* eslint-disable */
/**
 * Generated data model types.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type { AnyDataModel } from "convex/server"
import type { GenericId } from "convex/values"

/**
 * The names of all of your Convex tables.
 */
export type TableNames = "bookings" | "clusterPages" | "pillarPages" | "reviews" | "serviceAreas"

/**
 * The type of a document stored in Convex.
 */
export type Doc<TableName extends TableNames> = TableName extends "bookings"
  ? {
      _id: GenericId<"bookings">
      _creationTime: number
      serviceSlug: string
      serviceName: string
      customerName: string
      customerEmail: string
      customerPhone: string
      vehicleType?: string
      scheduledDate: string
      scheduledTime: string
      address?: string
      neighborhood?: string
      notes?: string
      status: string
      createdAt: number
    }
  : TableName extends "clusterPages"
    ? {
        _id: GenericId<"clusterPages">
        _creationTime: number
        slug: string
        pillarPageId: GenericId<"pillarPages">
        title: string
        metaDescription: string
        content: string
        keywords: string[]
        relatedClusterIds?: GenericId<"clusterPages">[]
      }
    : TableName extends "pillarPages"
      ? {
          _id: GenericId<"pillarPages">
          _creationTime: number
          slug: string
          serviceName: string
          title: string
          metaDescription: string
          content: string
          keywords: string[]
          heroImage?: string
          estimatedPrice?: string
          serviceAreas: string[]
        }
      : TableName extends "reviews"
        ? {
            _id: GenericId<"reviews">
            _creationTime: number
            serviceSlug?: string
            customerName: string
            rating: number
            comment: string
            location?: string
            verified: boolean
            createdAt: number
          }
        : TableName extends "serviceAreas"
          ? {
              _id: GenericId<"serviceAreas">
              _creationTime: number
              name: string
              slug: string
              description: string
              travelTime: string
              zipCodes: string[]
            }
          : never

/**
 * A type describing your Convex data model.
 *
 * This is used by Convex framework to generate type-safe helpers specific to
 * your app.
 */
export type DataModel = {
  bookings: Doc<"bookings">
  clusterPages: Doc<"clusterPages">
  pillarPages: Doc<"pillarPages">
  reviews: Doc<"reviews">
  serviceAreas: Doc<"serviceAreas">
}

export declare const dataModel: AnyDataModel
