export default function Dashboard() {

  return (

    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold">

          Dashboard

        </h1>

        <p className="text-slate-500">

          Bienvenido a KontApp

        </p>

      </div>

      <div className="grid gap-6 lg:grid-cols-4">

        <Card
          title="Empresas"
          value="0"
        />

        <Card
          title="Ventas"
          value="S/0"
        />

        <Card
          title="Compras"
          value="S/0"
        />

        <Card
          title="IGV"
          value="S/0"
        />

      </div>

    </div>

  )

}

function Card({

  title,

  value,

}:{

  title:string;

  value:string;

}){

  return(

    <div className="rounded-3xl bg-white p-8 shadow">

      <p className="text-slate-500">

        {title}

      </p>

      <h2 className="mt-3 text-3xl font-bold">

        {value}

      </h2>

    </div>

  )

}