import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import notFoundImage from '@/assets/images/dev.gif'
import { localizePath } from '@/lib/i18n'
import { rootMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'
import { RootDocument } from './root-document'

// Com um root layout por idioma, o 404 não tem layout para herdar e monta o documento inteiro
export const metadata: Metadata = {
  ...rootMetadata('pt'),
  title: `Página não encontrada | ${site.name}`,
}

// O export gera um único 404.html para o site todo, então a mensagem vai nos dois idiomas
export default function GlobalNotFound() {
  return (
    <RootDocument locale='pt'>
      <div className='flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 pt-20 pb-4 text-center'>
        <h1 className='mb-4 animate-bounce text-4xl font-bold'>Oops...</h1>
        {/* GIF animado: o otimizador do Next não converte, então vai o arquivo original */}
        <Image
          src={notFoundImage}
          alt='Animated guy with dark blue hood coding in a laptop'
          unoptimized
          className='mb-4 h-64 w-auto'
        />
        <p className='mb-4 text-lg text-black dark:text-white'>Erro 404: Página não encontrada</p>
        <p className='mb-8 text-gray-500 dark:text-gray-400'>
          Parece que você se perdeu. Vamos te levar de volta para a página inicial.
        </p>
        <Link
          href='/'
          className='rounded-sm bg-blue-500 px-4 py-2 text-white transition-colors duration-300 hover:bg-blue-700'
        >
          Voltar para a Página Inicial
        </Link>
        <p lang='en' className='mt-8 text-gray-500 dark:text-gray-400'>
          Page not found.{' '}
          {/* <a> comum: a home em inglês tem outro root layout */}
          <a href={localizePath('/', 'en')} className='text-blue-700 underline dark:text-blue-400'>
            Go to the homepage in English
          </a>
        </p>
      </div>
    </RootDocument>
  )
}
