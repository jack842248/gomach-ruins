import '../scss/style.scss';
import '../../node_modules/bootstrap/js/dist/collapse';
import './all.js';

function importAll(r) {
    r.keys().forEach(r);
}
importAll(require.context('../images', false, /\.(gif|png|jpe?g|svg|webp)$/i));
