export default class Province {
  constructor({ id, name, full_name, capital, region, latitude, longitude, display_order }) {
    this.id = id;
    this.name = name;
    this.full_name = full_name;
    this.capital = capital;
    this.region = region;
    this.latitude = latitude;
    this.longitude = longitude;
    this.display_order = display_order;
  }
}
