class Place {
  constructor(title, imageUri, address, location) {
    this.title = title;
    this.imageUri = imageUri;
    this.address = address;
    this.location = location; // location should be an object with lat and lng properties
    this.id = new Date().toString() + Math.random().toString(); // Unique ID generation
  }
}