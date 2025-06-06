/* Collection Lookup Utilities for Routing */

import { AssetIndex } from './asset-loader'
import { createCollectionSlug, jsonFileToSlug } from './navigation-utils'

/**
 * Collection lookup map for efficient slug-to-collection mapping
 */
export class CollectionLookup {
  private slugToCollection = new Map<string, AssetIndex['folders'][0]>()
  private nameToCollection = new Map<string, AssetIndex['folders'][0]>()
  private jsonFileToCollection = new Map<string, AssetIndex['folders'][0]>()

  constructor(collections: AssetIndex['folders']) {
    this.buildLookupMaps(collections)
  }

  private buildLookupMaps(collections: AssetIndex['folders']) {
    collections.forEach((collection) => {
      // Map by slug (URL-safe version of name)
      const slug = createCollectionSlug(collection.name)
      this.slugToCollection.set(slug, collection)

      // Map by exact name
      this.nameToCollection.set(collection.name, collection)

      // Map by JSON filename
      this.jsonFileToCollection.set(collection.jsonFile, collection)

      // Also map by JSON filename without extension (for compatibility)
      const jsonSlug = jsonFileToSlug(collection.jsonFile)
      this.slugToCollection.set(jsonSlug, collection)
    })
  }

  /**
   * Find collection by URL slug
   */
  findBySlug(slug: string): AssetIndex['folders'][0] | null {
    return this.slugToCollection.get(slug) || null
  }

  /**
   * Find collection by exact name
   */
  findByName(name: string): AssetIndex['folders'][0] | null {
    return this.nameToCollection.get(name) || null
  }

  /**
   * Find collection by JSON filename
   */
  findByJsonFile(jsonFile: string): AssetIndex['folders'][0] | null {
    return this.jsonFileToCollection.get(jsonFile) || null
  }

  /**
   * Get all available slugs (for debugging/validation)
   */
  getAllSlugs(): string[] {
    return Array.from(this.slugToCollection.keys())
  }

  /**
   * Check if a slug exists
   */
  hasSlug(slug: string): boolean {
    return this.slugToCollection.has(slug)
  }

  /**
   * Get collection slug from collection data
   */
  getSlugForCollection(collection: AssetIndex['folders'][0]): string {
    return createCollectionSlug(collection.name)
  }
}
