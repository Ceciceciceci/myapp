/**
 * Gallery photos loaded from image folders at build time.
 * Files are ordered by their numeric names (1, 1-A, 1-B, 2, 5-A …).
 */

function baseName(path) {
  return String(path || '')
    .replace(/^\.\//, '')
    .split('/')
    .pop();
}

/** Parse "15-B.png" → { n: 15, suffix: "B" }; plain "15.png" → suffix "". */
function parseSortKey(fileName) {
  const stem = baseName(fileName).replace(/\.[^.]+$/, '');
  const match = stem.match(/^(\d+)(?:-([A-Za-z]+))?$/i);
  if (!match) {
    return { n: Number.POSITIVE_INFINITY, suffix: stem.toUpperCase(), stem };
  }
  return {
    n: Number.parseInt(match[1], 10),
    suffix: match[2] ? match[2].toUpperCase() : '',
    stem,
  };
}

function comparePhotoNames(a, b) {
  const aKey = parseSortKey(a);
  const bKey = parseSortKey(b);

  if (aKey.n !== bKey.n) return aKey.n - bKey.n;

  // Bare number (15) before lettered variants (15-B)
  if (aKey.suffix !== bKey.suffix) {
    if (!aKey.suffix) return -1;
    if (!bKey.suffix) return 1;
    return aKey.suffix.localeCompare(bKey.suffix);
  }

  return baseName(a).localeCompare(baseName(b), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

function titleFromFileName(fileName) {
  return fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
}

function loadFolderPhotos(context) {
  return context
    .keys()
    .filter((key) => /\.(png|jpe?g|webp|gif)$/i.test(key))
    .sort(comparePhotoNames)
    .map((key) => {
      const src = context(key);
      const fileName = baseName(key);
      const title = titleFromFileName(fileName);

      return {
        src,
        width: 1000,
        height: 1250,
        alt: title,
        key: fileName.replace(/\.[^.]+$/, ''),
        title,
        fileName,
      };
    });
}

/* Populate each gallery from its image folder at build time. */
export const originalPhotos = loadFolderPhotos(
  require.context('../images/original', false, /\.(png|jpe?g|webp|gif)$/i),
);

export const fanartPhotos = loadFolderPhotos(
  require.context('../images/fanart', false, /\.(png|jpe?g|webp|gif)$/i),
);

export const foodartPhotos = loadFolderPhotos(
  require.context('../images/foodart', false, /\.(png|jpe?g|webp|gif)$/i),
);

export const galleryPhotos = {
  original: originalPhotos,
  fanart: fanartPhotos,
  foodart: foodartPhotos,
};

export const galleryMeta = {
  original: {
    title: 'original',
    blurb: 'please give some time for drawings to load, thanks!',
  },
  fanart: {
    title: 'fan art',
    blurb: 'please give some time for drawings to load, thanks!',
  },
  foodart: {
    title: 'food art',
    blurb: 'please give some time for drawings to load, thanks!',
  },
};
