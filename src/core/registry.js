// Only the shell knows the feature registry. Features receive a private mount point.
export class FeatureRegistry {
  #features=new Map();
  register(feature){if(!feature.id||typeof feature.mount!=='function'||this.#features.has(feature.id))throw new Error('Invalid or duplicate feature');this.#features.set(feature.id,feature);return this;}
  get(id){return this.#features.get(id);}
  list(){return [...this.#features.values()];}
}
