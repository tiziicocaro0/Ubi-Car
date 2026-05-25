import heroImage from "../assets/imagenHome.svg";
import SearchBar from "./SearchBar";


const Hero = () => {
  return (
    <section className="relative h-[520px] w-full overflow-hidden">
      <img
        src={heroImage}
        alt="Estacionamiento cubierto"
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/45"></div>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl font-bold text-white md:text-5xl">
          Encontrá tu cochera ideal
        </h1>

        <p className="mt-4 max-w-xl text-base text-white/90 md:text-lg">
          Reservá espacios seguros para tu vehículo de forma rápida y simple.
        </p>

        <div className="mt-8 w-full">
          <SearchBar variant="hero"/>
        </div>
      </div>
    </section>
  );
};

export default Hero;