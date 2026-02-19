import { Button, Card } from "flowbite-react";

function App() {

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <Card className="max-w-sm">
        <h5 className="text-2xl font-bold tracking-tight text-gray-900">
          Pokédex Migrada
        </h5>
        <p className="font-normal text-gray-700">
          Si ves este botón azul y esta tarjeta con bordes redondeados, 
          ¡Vite + Tailwind 4 + Flowbite están funcionando!
        </p>
        <Button color="blue">
          Probar botón de Flowbite
        </Button>
      </Card>
    </div>
  )
}

export default App
