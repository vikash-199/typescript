const profile = {
  name: 'Vikash',
  age: 28,
  cords: {
    lat: 0,
    lng: 15,
  },
  setAge(age: number): void {
    this.age = age;
  },
};

const { name, age }: { name: string; age: number } = profile;

const {
  cords: { lat, lng },
}: { cords: { lat: number; lng: number } } = profile;
