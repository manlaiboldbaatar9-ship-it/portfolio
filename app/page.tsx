import Image from "next/image";

export default function Home() {
  return (
    <div>
      <header className="w-[100vw] h-[10vh] bg-slate-200 flex  items-center justify-around text-xl">
        <h1 className="text-3xl font-bold px-20 pt-">Matheus Campos</h1>

        <a href="">home</a>
        <a href="">sobre</a>
        <a href="">portifolio</a>
        <a href="">servicos</a>
        <a href="">resumo</a>
        <a href="">contota</a>
      </header>
      <main className="w-[100vw] h-[70vh] bg-slate-200 flex  ">
        <div className="w-[50%] h-[100%] flex flex-col  px-40 pt-40 ">
          <p>Ola pessoas</p>
          <h1 className="text-7xl flex ">EU SOU UM PROGRAMADOR</h1>
          <p>Seja bem-vindo ao meu portifollo website</p>
          <h1 className="pt-20">
            <button className="w-[200px] h-[50px]  bg-black rounded-2xl text-white ">
              Saiba mais sobre mim
            </button>
          </h1>
          <div className="flex pt-70">
            <Image
              className="w-[5vw] h-[10vh]"
              src={"/in.jpg"}
              alt=""
              width={50}
              height={120}
            />
            <Image
              className="w-[5vw] h-[10vh]"
              src={"/ig.jpg"}
              alt=""
              width={50}
              height={120}
            />
          </div>
        </div>
        <div className="w-[50%] h-[100%] flex justify-start items-start ">
          <Image
            className="w-[40vw] h-[100vh]"
            src={"/code.jpg"}
            alt=""
            width={500}
            height={1200}
          />
        </div>
      </main>
    </div>
  );
}
