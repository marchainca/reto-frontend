/**
 * Simula el servidor que guarda una nota.
 *
 * Tarda un poco, como cualquier petición real, y falla solo cuando el texto
 * contiene la palabra completa «falla» (sin distinguir mayúsculas; admite
 * signos alrededor). No rechaza derivados ni subcadenas como «fallas»,
 * «fallado» o «fallatela». Así puedes reproducir el error sin depender de
 * la suerte ni de internet.
 */
export async function guardarNota(texto: string): Promise<void> {
  await new Promise((resolver) => setTimeout(resolver, 400));

  if (/\bfalla\b/i.test(texto)) {
    throw new Error("El servidor rechazó la nota");
  }
}
