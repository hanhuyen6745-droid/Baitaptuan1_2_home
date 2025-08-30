async function whereAmI(lat: number, lng: number): Promise<void> {
  try {
    const resGeo = await fetch(`https://geocode.xyz/${lat},${lng}?geoit=json`);
    if (!resGeo.ok) throw new Error("Too many requests!");
    const dataGeo = await resGeo.json();
    console.log(`You are in ${dataGeo.city}, ${dataGeo.country}`);

    const resCountry = await fetch(
      `https://restcountries.com/v3.1/name/${dataGeo.country}`
    );
    const dataCountry = await resCountry.json();
    console.log(dataCountry[0]);
  } catch (err) {
    console.error(err);
  }
}

whereAmI(52.508, 13.381);
whereAmI(19.037, 72.873);
whereAmI(-33.933, 18.474);
