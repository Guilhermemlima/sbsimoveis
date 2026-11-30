/** Maior lado que uma foto de imovel precisa ter para a web. */
const LADO_MAX = 1920;
const QUALIDADE = 0.82;

/**
 * Reduz a foto no proprio navegador antes de subir.
 *
 * Fotos de celular chegam com 3 a 8 MB. Como o site serve o arquivo original
 * para o visitante, cada foto grande e baixada inteira por quem abre o anuncio.
 * Aqui a imagem e redesenhada no limite de 1920px e reencodada em JPEG, o que
 * costuma derrubar 3 MB para algo entre 200 e 400 kB sem diferenca visivel.
 *
 * Em qualquer falha devolve o arquivo original: e melhor subir pesado do que
 * nao subir.
 */
export async function comprimirImagem(file: File): Promise<File> {
  if (!file.type.startsWith('image/')) return file;

  try {
    // imageOrientation preserva a rotacao do EXIF, que o canvas descartaria —
    // senao foto tirada em pe subiria deitada.
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });

    const escala = Math.min(1, LADO_MAX / Math.max(bitmap.width, bitmap.height));
    const largura = Math.round(bitmap.width * escala);
    const altura = Math.round(bitmap.height * escala);

    const canvas = document.createElement('canvas');
    canvas.width = largura;
    canvas.height = altura;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      bitmap.close();
      return file;
    }

    // PNG com transparencia viraria preto no JPEG; o fundo branco evita isso.
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, largura, altura);
    ctx.drawImage(bitmap, 0, 0, largura, altura);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', QUALIDADE)
    );

    // Se nao melhorou, fica com o original.
    if (!blob || blob.size >= file.size) return file;

    const nome = file.name.replace(/\.[^.]+$/, '') + '.jpg';
    return new File([blob], nome, { type: 'image/jpeg', lastModified: Date.now() });
  } catch {
    return file;
  }
}
