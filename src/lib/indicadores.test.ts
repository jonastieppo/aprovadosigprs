import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Indicador } from '../data/deficit';
import { buscarIndicadores, mesclarIndicadores, validarIndicadoresRemotos } from './indicadores';

const URL_API = 'https://api.exemplo.test/indicadores';

const respostaApi = [
  { id: 'peritos-ativa', valor: '278', rotulo: 'R1', contexto: 'C1', fonte: { nome: 'API', url: 'https://x' } },
  { id: 'cargos-vagos', valor: '231', rotulo: 'R2', contexto: 'C2', fonte: { nome: 'API', url: 'https://x' } },
  { id: 'aprovados-aguardando', valor: '306', rotulo: 'R3', contexto: 'C3', fonte: { nome: 'API', url: 'https://x' } },
];

const estaticos: Indicador[] = [
  { id: 'aprovados-aguardando', valor: '1', rotulo: 'Aprovados', contexto: 'ctx A', fonte: { nome: 'FUNDATEC', url: 'https://a' } },
  { id: 'outro-estatico', valor: '45%', rotulo: 'Outro', fonte: { nome: 'Fonte O', url: 'https://o' } },
  { id: 'peritos-ativa', valor: '2', rotulo: 'Peritos', contexto: 'ctx P', fonte: { nome: 'Transparência', url: 'https://p' } },
];

describe('validarIndicadoresRemotos', () => {
  it('aceita a resposta completa e devolve só { id, valor }', () => {
    expect(validarIndicadoresRemotos(respostaApi)).toEqual([
      { id: 'peritos-ativa', valor: '278' },
      { id: 'cargos-vagos', valor: '231' },
      { id: 'aprovados-aguardando', valor: '306' },
    ]);
  });

  it('descarta itens inválidos e mantém os válidos (entrada parcial)', () => {
    const entrada: unknown = [
      { id: 'peritos-ativa', valor: '278' },
      null,
      'texto',
      42,
      ['peritos-ativa', '1'],
      { id: 'sem-valor' },
      { valor: '10' },
      { id: 123, valor: '10' },
      { id: 'cargos-vagos', valor: '231' },
    ];
    expect(validarIndicadoresRemotos(entrada)).toEqual([
      { id: 'peritos-ativa', valor: '278' },
      { id: 'cargos-vagos', valor: '231' },
    ]);
  });

  it.each([null, undefined, {}, 'abc', 42, { dados: respostaApi }])('devolve [] quando a entrada não é array (%j)', (entrada) => {
    expect(validarIndicadoresRemotos(entrada)).toEqual([]);
  });

  it('descarta valor vazio ou de tipo errado', () => {
    const entrada: unknown = [
      { id: 'a', valor: '' },
      { id: 'b', valor: '   ' },
      { id: 'c', valor: 278 },
      { id: 'd', valor: null },
      { id: 'e', valor: { n: 1 } },
      { id: '', valor: '10' },
    ];
    expect(validarIndicadoresRemotos(entrada)).toEqual([]);
  });
});

describe('mesclarIndicadores', () => {
  const remotos = [
    { id: 'peritos-ativa', valor: '278' },
    { id: 'aprovados-aguardando', valor: '306' },
    { id: 'so-na-api', valor: '999' },
  ];

  it('substitui só o valor e preserva textos e fonte', () => {
    const [aprovados, , peritos] = mesclarIndicadores(estaticos, remotos);
    expect(aprovados).toEqual({ ...estaticos[0], valor: '306' });
    expect(peritos).toEqual({ ...estaticos[2], valor: '278' });
  });

  it('mantém a ordem dos estáticos e ignora ids desconhecidos', () => {
    const resultado = mesclarIndicadores(estaticos, remotos);
    expect(resultado.map((i) => i.id)).toEqual(['aprovados-aguardando', 'outro-estatico', 'peritos-ativa']);
    expect(resultado[1]).toBe(estaticos[1]);
  });

  it('não altera a lista estática original', () => {
    const copia = structuredClone(estaticos);
    mesclarIndicadores(estaticos, remotos);
    expect(estaticos).toEqual(copia);
  });

  it('sem remotos, devolve os mesmos valores', () => {
    expect(mesclarIndicadores(estaticos, [])).toEqual(estaticos);
  });
});

describe('buscarIndicadores', () => {
  let aviso: ReturnType<typeof vi.spyOn>;
  beforeEach(() => {
    aviso = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('devolve os indicadores validados em caso de sucesso', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify(respostaApi), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const resultado = await buscarIndicadores(URL_API);
    expect(resultado).toEqual([
      { id: 'peritos-ativa', valor: '278' },
      { id: 'cargos-vagos', valor: '231' },
      { id: 'aprovados-aguardando', valor: '306' },
    ]);
    expect(fetchMock).toHaveBeenCalledWith(URL_API, expect.objectContaining({ method: 'GET', credentials: 'omit' }));
    expect(aviso).not.toHaveBeenCalled();
  });

  it.each([404, 500, 503])('devolve [] com erro HTTP %i', async (status) => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('erro', { status })));
    await expect(buscarIndicadores(URL_API)).resolves.toEqual([]);
    expect(aviso).toHaveBeenCalledOnce(); // em dev, avisa no console
  });

  it('devolve [] com JSON inválido', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('<html>não é json', { status: 200 })));
    await expect(buscarIndicadores(URL_API)).resolves.toEqual([]);
  });

  it('devolve [] com falha de rede', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('Failed to fetch'))));
    await expect(buscarIndicadores(URL_API)).resolves.toEqual([]);
  });

  it('devolve [] quando estoura o tempo limite (cold start lento)', async () => {
    vi.useFakeTimers();
    let sinal: AbortSignal | undefined;
    // fetch que só termina quando é abortado, como o navegador faz.
    const fetchLento = vi.fn(
      (_url: string, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          sinal = init?.signal ?? undefined;
          sinal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
        }),
    );
    vi.stubGlobal('fetch', fetchLento);

    const promessa = buscarIndicadores(URL_API, 5_000);
    await vi.advanceTimersByTimeAsync(4_999);
    expect(sinal?.aborted).toBe(false);
    await vi.advanceTimersByTimeAsync(1);

    await expect(promessa).resolves.toEqual([]);
    expect(sinal?.aborted).toBe(true);
  });
});
