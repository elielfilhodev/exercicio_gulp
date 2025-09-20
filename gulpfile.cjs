// gulpfile.cjs  (CommonJS)
const { src, dest, series, parallel, watch } = require('gulp');

const dartSass = require('sass');
const gulpSass = require('gulp-sass')(dartSass);
const terser = require('gulp-terser');

const imagemin = require('gulp-imagemin');
const imageminMozjpeg = require('imagemin-mozjpeg');
const imageminOptipng = require('imagemin-optipng');
const imageminSvgo = require('imagemin-svgo');

const paths = {
    scss: 'src/scss/**/*.scss',
    js: 'src/js/**/*.js',
    img: 'src/images/**/*.{png,jpg,jpeg,svg,gif,webp}',
    out: { css: 'dist/css', js: 'dist/js', img: 'dist/images' }
};

function styles() {
    return src(paths.scss, { sourcemaps: true })
        .pipe(gulpSass({ outputStyle: 'compressed' }).on('error', gulpSass.logError))
        .pipe(dest(paths.out.css, { sourcemaps: '.' }));
}

function scripts() {
    return src(paths.js, { sourcemaps: true })
        .pipe(terser())
        .pipe(dest(paths.out.js, { sourcemaps: '.' }));
}

function images() {
    return src(paths.img)
        .pipe(imagemin([
            imageminMozjpeg({ quality: 78 }),
            imageminOptipng({ optimizationLevel: 5 }),
            imageminSvgo()
        ], { verbose: true }))
        .pipe(dest(paths.out.img));
}

function dev() {
    watch(paths.scss, styles);
    watch(paths.js, scripts);
    watch(paths.img, images);
}

// EXPorts em CommonJS:
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.build = series(parallel(styles, scripts, images));
exports.watch = dev;
exports.default = exports.build;
