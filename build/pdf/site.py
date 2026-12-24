"""Ставит второй блок с бесплатным материалом: PDF на пяти лендингах, книга из Telegram на двух. Можно запускать повторно: старый блок заменяется."""
import os, re, subprocess, tempfile
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
A = '<a class="{c}" href="{f}" target="_blank" rel="noopener">{i}</a>'
S = {
 'stellas': dict(css='assets/css/style.css', book='https://t.me/stellas_d/48', sec='grey', wrap='wrap',
  h='<h2 id="h-pdf">Словарь немецкого <b>в&nbsp;картинках</b></h2>', p='Бесплатная книга в Telegram-канале Stellas. Слово запоминается вместе с картинкой и артиклем',
  li=['Дом, кухня, город, еда, работа', 'Рядом с рисунком немецкое слово', 'Файл открывается прямо в Telegram'], alt='Карточки со словами и пост с визуальным словарем в Telegram',
  c='btn', i='<span class="btn__in"><span class="btn__glint" aria-hidden="true"></span><span class="btn__t">Забрать словарь</span></span>',
  style='.pdfb{padding-block:calc(var(--gap)*.45)}.pdfb{--box:linear-gradient(180deg,#d6eaff,#f3f9ff);--bul:#79c6e8;--pr:20px}.pdfb-box{border-radius:var(--r-top) var(--r-top) clamp(36px,5vw,72px) clamp(36px,5vw,72px)}'),
 'stellas-landing': dict(css='css/style.css', book='https://t.me/stellas_d/11', sec='sec', wrap='wrap',
  h='<h2 class="h" id="h-pdf">Вся грамматика в&nbsp;20&nbsp;таблицах</h2>', p='Бесплатная книга в Telegram-канале Stellas. Открываешь таблицу и сразу видишь нужную форму',
  li=['Артикли и существительные по падежам', 'Местоимения и предлоги', 'Числительные и время'], alt='Таблицы по немецкой грамматике и пост с книгой в Telegram',
  c='btn btn--l btn--sheen', i='<span>Забрать книгу</span>',
  style='.pdfb{padding-top:clamp(44px,4.4vw,72px);--box:#fff;--bul:var(--blue);--pr:12px}.pdfb .h{text-align:left}.pdfb-box{border-radius:12px;border-bottom:4px solid var(--red);box-shadow:0 0 44px rgba(90,100,125,.14);background:linear-gradient(90deg,#eef0f3 1px,transparent 0) 0 0/92px 100%,#fff}'),
 'nemeckiy-a0-c1': dict(css='assets/css/style.css', f='chitaem-po-nemecki', pages=(1, 5, 7), sec='', wrap='wrap',
  h='<h2 id="h-pdf">Читаем <span class="pdfb-nb">по-немецки</span> с&nbsp;первого дня</h2>', p='Бесплатный PDF для телефона. Все главные правила чтения на 18 экранах',
  li=['Буквы, умлауты и сочетания', 'Ударение и длина гласных', 'Тренировка и скороговорки'], alt='PDF с правилами чтения на немецком',
  c='btn btn--glare', i='<span>Открыть PDF</span>',
  style='.pdfb{padding:0 0 calc(var(--w1)*.92 + 28px);--box:var(--night);--bul:var(--green);--pr:20px}.pdfb-box{border-radius:var(--r-box);color:#c3c8c9}.pdfb-box h2,.pdfb-box li{color:#fff}.pdfb-dl{color:#c3c8c9}.pdfb-nb{white-space:nowrap}.pdfb-fan img{outline:1px solid rgba(255,255,255,.2);outline-offset:-1px}'),
 'stellas-bez-kursov': dict(css='assets/css/style.css', f='8-dialogov', pages=(1, 5, 6), sec='', wrap='pdfb-w',
  h='<h2 id="h-pdf"><i class="hand">Забери</i><span class="l"><b>8 диалогов</b> в&nbsp;телефон</span></h2>', p='Бесплатный PDF: врач, банк, квартира, работа. Что спросят и что ответить, с переводом',
  li=['Реплики как в чате', '7 фраз, если всё забыл', 'Тренировка с ответами'], alt='PDF 8 диалогов на немецком',
  c='btn', i='<span class="btn-t"><span>Открыть PDF</span></span><span class="btn-c"><svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></span>',
  style='.pdfb{padding-top:var(--sec);--box:var(--panel);--bul:var(--red);--pr:22px}.pdfb-w{width:min(100% - clamp(16px,5.6vw,80px),1448px);margin-inline:auto}.pdfb-box{border-radius:clamp(46px,6.9vw,100px)}.pdfb-box h2{font-size:clamp(32px,3.9vw,56px)}'),
 'nemeckij': dict(css='assets/css/style.css', f='padezhi', pages=(1, 3, 11), sec='sec sec--pale', wrap='wrap',
  h='<h2 class="h2" id="h-pdf"><span class="h2__serif">Падежи</span> <span class="script" data-t="без путаницы"><span>без путаницы</span></span></h2>', p='Бесплатный PDF для телефона: четыре вопроса, таблицы и предлоги в картинках',
  li=['Все артикли на одном экране', 'Девять предлогов с рисунками', 'Тренировка с ответами'], alt='PDF немецкие падежи без путаницы',
  c='btn', i='<span class="btn__face">Открыть PDF</span>',
  style='.pdfb{padding-block:clamp(44px,5.4vw,84px);--box:#fff;--bul:var(--blue);--pr:10px}.pdfb-box{border-radius:var(--r)}.pdfb .h2{margin-bottom:0;text-align:inherit}.pdfb-fan{background:var(--blue-g)}'),
 'stellas-doma': dict(css='css/style.css', f='28-dney', pages=(1, 3, 4), sec='sheet', wrap='pdfb-w',
  h='<h2 class="h2" id="h-pdf">28 дней немецкого дома</h2>', p='Бесплатный PDF для телефона. Кухня, ванная, гостиная, улица: одно задание и одна фраза в день',
  li=['28 заданий по 15 минут', '32 слова с картинками', 'Трекер с шариками'], alt='PDF 28 дней немецкого дома',
  c='btn', i='<span class="btn__edge"></span><span class="btn__face"><span class="btn__t">Открыть PDF</span></span>',
  style='.pdfb{--box:var(--lav) url(../assets/img/bokeh-lav.webp) center/cover;--bul:var(--red);--pr:18px}.pdfb-box{border-radius:var(--r-panel)}.pdfb .h2{text-align:inherit}.sheet.pdfb{margin-bottom:clamp(64px,6.6vw,104px)}'),
 'stellas-po-planu': dict(css='css/style.css', f='shest-vremen', pages=(1, 2, 5), sec='quilt', wrap='wrap',
  h='<h2 class="h2 grad" id="h-pdf">Шесть времён <b>на&nbsp;одной линии</b></h2>', p='Бесплатный PDF для телефона: как говорить о прошлом, настоящем и будущем',
  li=['Схема выбора за 10 секунд', 'Таблицы и 24 глагола', 'Тренировка с ответами'], alt='PDF шесть немецких времён',
  c='btn', i='<span class="btn__face"><span class="btn__glare"></span><span class="btn__text">Открыть PDF</span></span>',
  style='.pdfb{padding:var(--sec) 0 calc(var(--r-sheet) + 12px);--box:linear-gradient(150deg,#262626,#151515);--bul:var(--gold);--pr:20px;color:var(--body-d)}.pdfb-box{border-radius:32px;box-shadow:0 0 0 1px #3a3a3a}.pdfb-box::after{content:"";position:absolute;inset:9px;border:1px dashed #6a6a6a;border-radius:24px;pointer-events:none}.pdfb .h2{font-size:clamp(28px,3.1vw,50px)}.pdfb-dl{color:var(--body-d)}.pdfb li{color:#fff}.pdfb-fan img{outline:1px solid rgba(255,255,255,.2);outline-offset:-1px}'),
}
BASE = '''.pdfb-box{position:relative;overflow:hidden;background:var(--box);display:grid;grid-template-columns:1.08fr 1fr;min-height:520px;text-align:left}
.pdfb-tx{align-self:center;padding:clamp(28px,4.6vw,72px) 28px clamp(28px,4.6vw,72px) clamp(24px,5vw,76px)}
.pdfb-tx>p{margin-top:16px;max-width:30em;text-align:left;text-wrap:pretty}
.pdfb-li{list-style:none;margin:20px 0 28px;padding:0;display:grid;gap:9px}
.pdfb-li li{position:relative;padding-left:26px;line-height:1.35}
.pdfb-li li::before{content:"";position:absolute;left:2px;top:.36em;width:.62em;height:.62em;border-radius:50%;background:var(--bul)}
.pdfb-go{display:flex;flex-wrap:wrap;align-items:center;gap:14px 26px}
.pdfb-dl{display:inline-flex;align-items:center;min-height:44px;font-size:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
.pdfb-tg{font-size:15.5px;line-height:1.35}
.pdfb-dl:hover{text-decoration-thickness:2px}
.pdfb-fan{position:relative;display:block;min-height:430px}
.pdfb-fan img{position:absolute;left:50%;top:clamp(34px,4vw,56px);width:clamp(210px,20.5vw,290px);height:auto;margin-left:calc(clamp(210px,20.5vw,290px)/-2);border-radius:var(--pr);box-shadow:0 0 0 1px rgba(20,24,40,.1),0 26px 50px -18px rgba(10,14,30,.5);transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.pdfb-fan img:nth-child(1){transform:translate(-46%,56px) rotate(-8deg)}
.pdfb-fan img:nth-child(2){transform:translate(46%,56px) rotate(8deg)}
@media (hover:hover){.pdfb-fan:hover img:nth-child(1){transform:translate(-56%,50px) rotate(-10deg)}.pdfb-fan:hover img:nth-child(2){transform:translate(56%,50px) rotate(10deg)}}
.pdfb-fan.is-book{display:grid;place-items:center;min-height:0}.pdfb-fan.is-book img:nth-child(1){position:static;width:min(100%,560px);margin:0;border-radius:0;box-shadow:none;transform:none}
@media (max-width:860px){.pdfb-box{grid-template-columns:minmax(0,1fr);min-height:0}.pdfb-tx{padding:36px 24px 0}.pdfb-fan{min-height:336px;margin-top:26px}.pdfb-fan img{top:22px;width:min(52vw,230px);margin-left:calc(min(52vw,230px)/-2)}.pdfb-fan.is-book{min-height:0;margin-top:6px}.pdfb-fan.is-book img:nth-child(1){width:min(100%,400px)}.pdfb-fan img:nth-child(1){transform:translate(-36%,34px) rotate(-7deg)}.pdfb-fan img:nth-child(2){transform:translate(36%,34px) rotate(7deg)}}
@media (prefers-reduced-motion:reduce){.pdfb-fan img{transition:none}}'''
M1, M2, C1, C2 = '<!-- Бесплатный PDF -->', '<!-- /Бесплатный PDF -->', '/* Бесплатный PDF */', '/* /Бесплатный PDF */'
for s, d in S.items():
    if 'book' in d:
        pic = f'<img src="pdf/kniga.webp" width="1024" height="1024" alt="{d["alt"]}" loading="lazy" decoding="async">'
        go = A.format(c=d['c'], f=d['book'], i=d['i']) + '<span class="pdfb-tg">Откроется пост в канале @stellas_d</span>'
        fan, sid = f'<a class="pdfb-fan is-book" href="{d["book"]}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">{pic}</a>', 'kniga'
    else:
        pdf = f'pdf/{d["f"]}.pdf'
        mb = f'{os.path.getsize(f"{ROOT}/{s}/{pdf}") / 1048576:.1f}'.replace('.', ',')
        with tempfile.TemporaryDirectory() as t:
            for k, n in enumerate(d['pages'], 1):
                subprocess.run(['pdftoppm', '-r', '150', '-f', str(n), '-l', str(n), '-singlefile', '-png', f'{ROOT}/{s}/{pdf}', f'{t}/p'], check=True, stderr=subprocess.DEVNULL)
                Image.open(f'{t}/p.png').convert('RGB').resize((580, 1255), Image.LANCZOS).save(f'{ROOT}/{s}/pdf/page-{k}.webp', quality=80, method=6)
        pic = lambda k, alt='': f'<img src="pdf/page-{k}.webp" width="580" height="1255" alt="{alt}" loading="lazy" decoding="async">'
        go = A.format(c=d['c'], f=pdf, i=d['i']) + f'<a class="pdfb-dl" href="{pdf}" download>Скачать, {mb} МБ</a>'
        fan, sid = f'<a class="pdfb-fan" href="{pdf}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">{pic(2)}{pic(3)}{pic(1)}</a>', 'pdf'
    html = f'''{M1}
<section class="{(d["sec"] + " pdfb").strip()}" id="{sid}" aria-labelledby="h-pdf">
  <div class="{d["wrap"]}">
    <div class="pdfb-box">
      <div class="pdfb-tx">
        {d["h"]}
        <p>{d["p"]}</p>
        <ul class="pdfb-li">{"".join(f"<li>{x}</li>" for x in d["li"])}</ul>
        <div class="pdfb-go">{go}</div>
      </div>
      {fan}
    </div>
  </div>
</section>
{M2}'''
    p = f'{ROOT}/{s}/index.html'; h = open(p, encoding='utf-8').read()
    h = re.sub(r'\n*' + re.escape(M1) + '.*?' + re.escape(M2), '', h, flags=re.S)
    i = h.index('</section>', re.search(r'<section[^>]*hero', h).start()) + 10  # второй блок, сразу после первого экрана
    open(p, 'w', encoding='utf-8').write(h[:i] + '\n\n' + html + h[i:])
    p = f'{ROOT}/{s}/{d["css"]}'; c = open(p, encoding='utf-8').read()
    c = re.sub(r'\n*' + re.escape(C1) + '.*?' + re.escape(C2) + '\n?', '\n', c, flags=re.S).rstrip('\n')
    open(p, 'w', encoding='utf-8').write(c + f'\n\n{C1}\n{BASE}\n{d["style"]}\n{C2}\n')
