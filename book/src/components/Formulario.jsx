import React, { useState } from "react";

const Formulario = () => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
  });

  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setEnviado(true);

    try {
      const response = await fetch(
        "https://bi830of4d7.execute-api.us-east-2.amazonaws.com/bookandrea",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setFormData({
          title: "",
          author: "",
        });
        setTimeout(() => {
          setEnviado(false);
        }, 3000);
      } else {
        setError("Hubo un problema al enviar el mensaje.");
        setTimeout(() => {
          setError(null);
        }, 3000);
      }
    } catch (err) {
      setError("Error de conexión. Intenta nuevamente.");
      setTimeout(() => {
        setError(null);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-300 to-pink-200 flex items-center justify-center">
      <div className="w-full max-w-lg p-8 bg-white shadow-xl rounded-lg">
        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
          Formulario Libro
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="mb-4">
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor="title"
            >
              Título
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <div className="mb-4">
            <label
              className="block text-sm font-medium text-gray-700"
              htmlFor="author"
            >
              Autor
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-500 text-white py-3 px-4 rounded-md hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            Enviar
          </button>
        </form>

        {/* Mensaje de confirmación */}
        {enviado && !error && (
          <div className="mt-4 text-center p-4 bg-green-500 text-white rounded-md">
            ¡Formulario enviado con éxito! Gracias por tu mensaje.
          </div>
        )}

        {/* Mensaje de error */}
        {error && (
          <div className="mt-4 text-center p-4 bg-red-500 text-white rounded-md">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default Formulario;
