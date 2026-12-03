import Highlight from './Highlight';

type Props = {
  id: string;
  titulo: string;
  destaque?: string;
  introducao?: string;
};

export default function SectionTitle({ id, titulo, destaque, introducao }: Props) {
  return (
    <div className="mb-10 max-w-3xl">
      <h2
        id={id}
        className="text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl"
      >
        {titulo} {destaque && <Highlight>{destaque}</Highlight>}
      </h2>
      <span aria-hidden="true" className="mt-4 block h-0.5 w-16 bg-gold-400" />
      {introducao && <p className="mt-4 text-base font-medium text-slate-300 sm:text-lg">{introducao}</p>}
    </div>
  );
}
