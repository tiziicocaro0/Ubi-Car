import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import heroImage from "../assets/imagenSobreEmpresa.svg";
import BackButton from "../components/BackButton";
import { IoBusiness } from "react-icons/io5";

function Company() {
  return (
    <>
      <main className="min-h-screen bg-slate-50 px-4 py-8">
        <div className="mx-auto max-w-7xl">
         
         <BackButton />

          <section className="mt-8 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-200">
            <div className="relative min-h-[430px]">
              <img
                src={heroImage}
                alt="Empresa UbiCar"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-blue-950/35 via-blue-950/15 to-transparent"></div>

              <div className="relative z-10 flex min-h-[430px] items-end p-6 md:p-10 lg:p-12">
                <div className="max-w-3xl rounded-3xl bg-white/95 p-7 shadow-xl backdrop-blur md:p-9">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
                    Sobre la empresa
                  </p>

                  <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                    Datos de la empresa
                  </h1>

                  <p className="mt-6 text-lg leading-8 text-gray-700">
                    UbiCar es una plataforma digital que facilita el contacto
                    entre personas que necesitan estacionamiento y propietarios
                    que desean ofrecer sus cocheras.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <article className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-200 lg:col-span-2">
              <section>
                <h2 className="text-2xl font-bold text-gray-900">
                  Proveedor de la Plataforma UbiCar
                </h2>

                <p className="mt-4 leading-8 text-gray-700">
                  UbiCar Technologies Inc.
                  <br />
                  Buenos Aires, Argentina
                </p>
              </section>

              <section className="mt-10">
                <h2 className="text-2xl font-bold text-gray-900">
                  Qué hacemos
                </h2>

                <p className="mt-4 leading-8 text-gray-700">
                  UbiCar es una plataforma digital que facilita el contacto
                  entre personas que necesitan estacionamiento y propietarios
                  que desean ofrecer sus cocheras.
                </p>
              </section>

              <section className="mt-10">
                <h2 className="text-2xl font-bold text-gray-900">
                  Responsabilidad de los vendedores
                </h2>

                <p className="mt-4 leading-8 text-gray-700">
                  Los vendedores son responsables de la información publicada,
                  la disponibilidad, el precio y las condiciones de uso de cada
                  cochera. UbiCar actúa como intermediario tecnológico para
                  facilitar la comunicación y gestión de reservas.
                </p>
              </section>
            </article>

            <aside className="h-fit rounded-3xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                <IoBusiness/>
              </div>

              <h2 className="mt-5 text-xl font-bold text-gray-900">
                Contacto
              </h2>

              <div className="mt-5 space-y-4 text-sm text-gray-700">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="font-semibold text-blue-950">Email</p>
                  <p className="mt-1">soporte@ubicar.com</p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="font-semibold text-blue-950">
                    Atención al cliente
                  </p>
                  <p className="mt-1">Lunes a viernes de 9 a 18 hs.</p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="font-semibold text-blue-950">Ubicación</p>
                  <p className="mt-1">Buenos Aires, Argentina</p>
                </div>
              </div>
            </aside>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Company;