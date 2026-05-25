import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import BackButton from "../components/BackButton";
import { IoDocumentText } from "react-icons/io5";

export default function Terms() {
  return (
    <>
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        
        <BackButton />

        <section className="mt-8 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-200 md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
            Términos legales
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Términos de servicio
          </h1>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-gray-700">
            UbiCar conecta personas que necesitan estacionar con personas que
            ofrecen cocheras disponibles. Al usar la plataforma, aceptás estos
            términos de servicio.
          </p>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <article className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-200 lg:col-span-2">
            <section>
              <h2 className="text-2xl font-bold text-gray-900">
               • Términos de Servicio para Usuarios
              </h2>

              <p className="mt-4 leading-8 text-gray-700">
                Como usuario, podés buscar y reservar cocheras disponibles.
                Es tu responsabilidad ingresar datos reales y respetar las
                condiciones de cada reserva.
              </p>
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900">
               • Términos para Vendedores
              </h2>

              <p className="mt-4 leading-8 text-gray-700">
                Como vendedor, podés publicar cocheras, definir disponibilidad,
                precio y condiciones de uso. Sos responsable de que la
                información publicada sea clara, real y actualizada.
              </p>
            </section>

            <section className="mt-10">
              <h3 className="text-xl font-bold text-gray-900">
               • Reservas
              </h3>

              <p className="mt-4 leading-8 text-gray-700">
                Las reservas se confirman según disponibilidad. UbiCar podrá
                intervenir como intermediario ante conflictos entre usuarios y
                vendedores.
              </p>
            </section>

            <section className="mt-10">
              <h3 className="text-xl font-bold text-gray-900">
               • Uso responsable
              </h3>

              <p className="mt-4 leading-8 text-gray-700">
                No se permite publicar información falsa, usar cuentas de
                terceros ni realizar acciones que perjudiquen a otros usuarios
                o a la plataforma.
              </p>
            </section>
          </article>

          <aside className="h-fit rounded-3xl bg-white p-7 shadow-sm ring-1 ring-gray-200">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
              <IoDocumentText/>
            </div>

            <p className="mt-5 text-lg font-semibold leading-7 text-gray-900">
              Recibí ayuda con reservas, cuenta y otros asuntos.
            </p>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Si tenés dudas sobre los términos de uso, reservas o condiciones
              de la plataforma, podés comunicarte con el equipo de UbiCar.
            </p>

          </aside>
        </section>
      </div>
    </main>
    <Footer />
    </>
  );
}