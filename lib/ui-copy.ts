import type { Language } from './artist-types';

const en = {
  home: 'Home', music: 'Music', videos: 'Videos', about: 'About', follow: 'Contact',
  mainNav: 'Main navigation', mobileNav: 'Mobile navigation', openMenu: 'Open menu', closeMenu: 'Close menu',
  language: 'Choose language', official: 'Official website', skip: 'Skip to content', explore: 'Explore music', exploreVideos: 'Watch videos',
  stay: 'Stay connected.', stories: 'Music and new stories.', videoStories: 'ASMR and new videos.',
  listenNow: 'Listen now', watchNow: 'Watch now', latest: 'Latest release.', latestVideo: 'Latest video.',
  newMusic: 'New music', newVideo: 'New video', allSongs: 'All songs.', allVideos: 'All videos.',
  fullSong: 'Listen to the full song on our official YouTube channel.', fullVideo: 'Watch the full video on our official YouTube channel.',
  listen: 'Listen on YouTube', watch: 'Watch on YouTube', visit: 'Visit our YouTube channel',
  touch: 'Stay in touch', continues: 'The story continues.',
  cta: 'Full songs on YouTube. Like, leave a comment and subscribe to our channel.',
  videoCta: 'Full videos on YouTube. Like, leave a comment and subscribe to the channel.',
  rights: 'All rights reserved.', all: 'All', duet: 'Duets', filter: 'Filter by artist',
  search: 'Search songs', searchVideos: 'Search videos', closeSearch: 'Close search', placeholder: 'Title or artist name…',
  clear: 'Clear search', grid: 'Grid view', list: 'List view', newTab: 'opens in a new tab', results: 'songs', videoResults: 'videos',
  empty: 'No results found.', emptyHint: 'Try another title or show all results.', reset: 'Show all',
  draft: 'Preview — not published', missingHero: 'Artist photograph has not been added yet.',
  awaiting: 'The official catalog is being prepared.', missingLinks: 'Official links have not been added yet.',
    songDetails:'Song details', chooseWhere:'Choose where to listen or watch', closeDialog:'Close', profileLink:'Official profile', soon:'Coming soon', upcoming:'Coming soon.', upcomingHint:'New songs are released every day on our YouTube channel.'
};
export type UiCopy = typeof en;
export const uiCopy: Record<Language, UiCopy> = {
  en,
  az: {
    home:'Ana səhifə', music:'Musiqi', videos:'Videolar', about:'Haqqında', follow:'Əlaqə', mainNav:'Əsas naviqasiya', mobileNav:'Mobil naviqasiya',
    openMenu:'Menyunu aç', closeMenu:'Menyunu bağla', language:'Dili seç', official:'Rəsmi sayt', skip:'Məzmuna keç', explore:'Musiqini kəşf et', exploreVideos:'Videolara bax',
    stay:'Bizimlə qal.', stories:'Musiqi və yeni hekayələr.', videoStories:'ASMR və yeni videolar.', listenNow:'İndi dinlə', watchNow:'İndi izlə',
    latest:'Yeni mahnı.', latestVideo:'Yeni video.', newMusic:'Son buraxılış', newVideo:'Yeni video', allSongs:'Bütün mahnılar.', allVideos:'Bütün videolar.',
    fullSong:'Tam mahnını rəsmi YouTube kanalında dinlə.', fullVideo:'Tam videonu rəsmi YouTube kanalında izlə.', listen:'YouTube-da dinlə', watch:'YouTube-da izlə', visit:'YouTube kanalımıza keç',
    touch:'Əlaqədə qal', continues:'Hekayəmiz davam edir.', cta:'Tam mahnılar YouTube-da. Bəyən, fikrini şərhlərdə bölüş və kanalımıza abunə ol.',
    videoCta:'Tam videolar YouTube-da. Bəyən, şərh yaz və kanala abunə ol.', rights:'Bütün hüquqlar qorunur.', all:'Hamısı', duet:'Duetlər', filter:'İfaçıya görə süzgəc',
    search:'Mahnı axtar', searchVideos:'Video axtar', closeSearch:'Axtarışı bağla', placeholder:'Mahnı və ya ifaçı adı…', clear:'Axtarışı təmizlə', grid:'Şəbəkə görünüşü', list:'Siyahı görünüşü',
    newTab:'yeni pəncərədə açılır', results:'mahnı', videoResults:'video', empty:'Nəticə tapılmadı.', emptyHint:'Başqa ad axtarın və ya bütün nəticələrə baxın.', reset:'Hamısını göstər',
    draft:'Önizləmə — yayımlanmayıb', missingHero:'İfaçı fotoşəkli hələ əlavə edilməyib.', awaiting:'Rəsmi kataloq hazırlanır.', missingLinks:'Rəsmi keçidlər hələ əlavə edilməyib.',
    songDetails:'Mahnı haqqında', chooseWhere:'Harada dinləyəcəyini və ya izləyəcəyini seç', closeDialog:'Bağla', profileLink:'Rəsmi profil', soon:'Tezliklə', upcoming:'Tezliklə.', upcomingHint:'Yeni mahnılar hər gün YouTube kanalımızda yayımlanır.'
  },
  tr: {
    home:'Ana sayfa', music:'Müzik', videos:'Videolar', about:'Hakkımızda', follow:'İletişim', mainNav:'Ana gezinme', mobileNav:'Mobil gezinme',
    openMenu:'Menüyü aç', closeMenu:'Menüyü kapat', language:'Dil seç', official:'Resmî web sitesi', skip:'İçeriğe geç', explore:'Müziği keşfet', exploreVideos:'Videoları izle',
    stay:'Birlikte kalalım.', stories:'Müzik ve yeni hikâyeler.', videoStories:'ASMR ve yeni videolar.', listenNow:'Şimdi dinle', watchNow:'Şimdi izle',
    latest:'Yeni şarkı.', latestVideo:'Yeni video.', newMusic:'Son yayın', newVideo:'Yeni video', allSongs:'Bütün şarkılar.', allVideos:'Bütün videolar.',
    fullSong:'Şarkının tamamını resmî YouTube kanalında dinle.', fullVideo:'Videonun tamamını resmî YouTube kanalında izle.', listen:'YouTube’da dinle', watch:'YouTube’da izle', visit:'YouTube kanalımıza git',
    touch:'İletişimde kal', continues:'Hikâyemiz devam ediyor.', cta:'Şarkıların tamamı YouTube’da. Beğen, yorumunu paylaş ve kanalımıza abone ol.',
    videoCta:'Videoların tamamı YouTube’da. Beğen, yorum yap ve kanala abone ol.', rights:'Bütün hakları saklıdır.', all:'Hepsi', duet:'Düetler', filter:'Sanatçıya göre filtrele',
    search:'Şarkı ara', searchVideos:'Video ara', closeSearch:'Aramayı kapat', placeholder:'Şarkı veya sanatçı adı…', clear:'Aramayı temizle', grid:'Izgara görünümü', list:'Liste görünümü',
    newTab:'yeni sekmede açılır', results:'şarkı', videoResults:'video', empty:'Sonuç bulunamadı.', emptyHint:'Başka bir ad ara veya tüm sonuçları göster.', reset:'Tümünü göster',
    draft:'Önizleme — yayımlanmadı', missingHero:'Sanatçı fotoğrafı henüz eklenmedi.', awaiting:'Resmî katalog hazırlanıyor.', missingLinks:'Resmî bağlantılar henüz eklenmedi.',
    songDetails:'Şarkı ayrıntıları', chooseWhere:'Nerede dinleyeceğini veya izleyeceğini seç', closeDialog:'Kapat', profileLink:'Resmî profil', soon:'Yakında', upcoming:'Yakında.', upcomingHint:'Yeni şarkılar her gün YouTube kanalımızda yayımlanıyor.'
  },
  uk: {
    home:'Головна', music:'Музика', videos:'Відео', about:'Про нас', follow:'Контакти', mainNav:'Головна навігація', mobileNav:'Мобільна навігація',
    openMenu:'Відкрити меню', closeMenu:'Закрити меню', language:'Обрати мову', official:'Офіційний сайт', skip:'Перейти до вмісту', explore:'Слухати музику', exploreVideos:'Дивитися відео',
    stay:'Залишаймося на зв’язку.', stories:'Музика та нові історії.', videoStories:'ASMR та нові відео.', listenNow:'Слухати зараз', watchNow:'Дивитися зараз',
    latest:'Новий реліз.', latestVideo:'Нове відео.', newMusic:'Нова музика', newVideo:'Нове відео', allSongs:'Усі пісні.', allVideos:'Усі відео.',
    fullSong:'Слухай повну пісню на нашому офіційному YouTube-каналі.', fullVideo:'Дивись повне відео на нашому офіційному YouTube-каналі.', listen:'Слухати на YouTube', watch:'Дивитися на YouTube', visit:'Перейти на наш YouTube-канал',
    touch:'Будьмо на зв’язку', continues:'Історія триває.', cta:'Повні пісні — на YouTube. Став уподобайку, залишай коментар і підписуйся на наш канал.',
    videoCta:'Повні відео — на YouTube. Став уподобайку, залишай коментар і підписуйся на канал.', rights:'Усі права захищено.', all:'Усі', duet:'Дуети', filter:'Фільтр за виконавцем',
    search:'Пошук пісень', searchVideos:'Пошук відео', closeSearch:'Закрити пошук', placeholder:'Назва або ім’я виконавця…', clear:'Очистити пошук', grid:'Сітка', list:'Список',
    newTab:'відкривається в новій вкладці', results:'пісень', videoResults:'відео', empty:'Нічого не знайдено.', emptyHint:'Спробуй іншу назву або переглянь усі результати.', reset:'Показати всі',
    draft:'Попередній перегляд — не опубліковано', missingHero:'Фото виконавців ще не додано.', awaiting:'Офіційний каталог готується.', missingLinks:'Офіційні посилання ще не додано.',
    songDetails:'Про пісню', chooseWhere:'Обери, де слухати або дивитися', closeDialog:'Закрити', profileLink:'Офіційний профіль', soon:'Незабаром', upcoming:'Незабаром.', upcomingHint:'Нові пісні щодня виходять на нашому YouTube-каналі.'
  },
  ru: {
    home:'Главная', music:'Музыка', videos:'Видео', about:'Об артисте', follow:'Контакты', mainNav:'Основная навигация', mobileNav:'Мобильная навигация',
    openMenu:'Открыть меню', closeMenu:'Закрыть меню', language:'Выбрать язык', official:'Официальный сайт', skip:'Перейти к содержимому', explore:'Слушать песни', exploreVideos:'Смотреть видео',
    stay:'Будем на связи.', stories:'Новые песни каждый день.', videoStories:'ASMR и новые видео.', listenNow:'Слушать сейчас', watchNow:'Смотреть сейчас',
    latest:'Новая песня.', latestVideo:'Новое видео.', newMusic:'Новый релиз', newVideo:'Новое видео', allSongs:'Все песни.', allVideos:'Все видео.',
    fullSong:'Полная версия песни — на нашем официальном YouTube-канале.', fullVideo:'Полное видео — на нашем официальном YouTube-канале.', listen:'Слушать на YouTube', watch:'Смотреть на YouTube', visit:'Перейти на YouTube-канал',
    touch:'Оставайтесь на связи', continues:'История продолжается.', cta:'Полные песни — на YouTube. Ставьте лайк, пишите в комментариях и подписывайтесь на канал.',
    videoCta:'Полные видео — на YouTube. Ставьте лайк, пишите комментарии и подписывайтесь на канал.', rights:'Все права защищены.', all:'Все', duet:'Дуэты', filter:'Фильтр по исполнителю',
    search:'Поиск песен', searchVideos:'Поиск видео', closeSearch:'Закрыть поиск', placeholder:'Название песни…', clear:'Очистить поиск', grid:'Сетка', list:'Список',
    newTab:'откроется в новой вкладке', results:'песен', videoResults:'видео', empty:'Ничего не найдено.', emptyHint:'Попробуйте другое название или покажите все песни.', reset:'Показать все',
    draft:'Предпросмотр — не опубликовано', missingHero:'Фото исполнителя ещё не добавлено.', awaiting:'Официальный каталог готовится.', missingLinks:'Официальные ссылки ещё не добавлены.',
    songDetails:'О песне', chooseWhere:'Выберите, где слушать или смотреть', closeDialog:'Закрыть', profileLink:'Официальный профиль', soon:'Скоро', upcoming:'Скоро.', upcomingHint:'Новые песни выходят каждый день на нашем YouTube-канале.'
  }
};
export const languageNames: Record<Language,string> = { en:'English', az:'Azərbaycanca', tr:'Türkçe', uk:'Українська', ru:'Русский' };
export const ogLocales: Record<Language,string> = { en:'en_US', az:'az_AZ', tr:'tr_TR', uk:'uk_UA', ru:'ru_RU' };
