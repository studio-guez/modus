<!--
  TEMPORARY — "Comment tu bouges ?" survey note on the homepage.

  Self-contained on purpose so it can be removed in three steps:
    1. delete this file
    2. delete website/public/font-comment-tu-bouges/
    3. delete the <app-comment-tu-bouges-note/> line in components/AppHeaderHome.vue

  Closing it is never persisted (no cookie, no localStorage): the state lives in
  this component, so the note comes back every time the homepage is mounted.
-->
<template>
  <!-- Teleported out of the page: the page transition puts a `transform` on the page
       root, which would re-anchor this position:fixed card mid-transition and make it
       jump. #teleports is Nuxt's SSR-safe target, so the note is still server-rendered. -->
  <Teleport to="#teleports">
    <Transition name="v-ctb-note">
      <aside
        v-if="isOpen"
        class="v-ctb-note"
        aria-label="Enquête Comment tu bouges ?"
      >
        <button
          type="button"
          class="v-ctb-note__close"
          aria-label="Fermer"
          @click="isOpen = false"
        >
          <svg-close/>
        </button>

        <!-- viewBox cropped to the lettering; the swooshes run past it and are clipped
             by the card (overflow: visible here, hidden on .v-ctb-note). -->
        <svg
          class="v-ctb-note__logo"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 270 128"
          fill="none"
          role="img"
        >
          <title>Comment tu bouges ?</title>
          <path d="M165.643 71.3689C164.067 70.4563 162.356 73.3308 159.744 73.2852C144.659 70.9126 133.627 89.9388 145.605 91.7182H145.56C148.397 92.0376 150.333 92.0376 153.17 90.6688C153.53 103.581 135.969 110.881 135.203 106.592C134.483 101.802 140.517 99.2466 145.83 99.2922H146.01C148.171 99.2922 151.324 95.1402 149.117 94.9121C138.355 93.9539 124.981 107.642 130.25 114.531C135.563 120.052 146.19 114.486 149.702 110.744C155.511 104.494 156.232 95.7333 159.969 87.7943C161.545 84.4636 167.534 72.4183 165.688 71.3232L165.643 71.3689ZM155.511 84.783C154.07 86.4712 147.811 88.1137 146.19 82.8667C145.019 77.3915 156.412 74.289 159.069 78.1672C158.438 80.4029 156.997 83.0036 155.511 84.783ZM189.959 75.2927C188.698 75.7034 187.797 76.3878 186.807 77.1634C182.754 80.4029 179.467 81.361 177.215 81.361C173.928 81.361 172.758 79.3078 174.604 79.171C180.097 78.7603 185.186 76.114 187.977 71.597C188.653 70.502 189.058 69.3613 188.608 68.2206C187.437 65.2549 183.429 64.8443 180.232 65.8481C173.613 67.9012 165.553 75.1558 166.003 82.0454C166.408 91.4445 182.259 88.1594 190.094 77.3003C190.454 76.8896 190.724 76.3878 190.769 75.8859C190.814 75.4752 190.364 75.2015 190.004 75.3383L189.959 75.2927ZM180.323 69.6807C181.358 69.7719 182.214 70.3651 182.529 71.0038H182.574C184.105 73.9696 177.035 76.2509 173.208 75.019C173.838 71.6882 177.125 69.4525 180.323 69.6807ZM222.38 61.5592C221.569 62.6998 220.489 64.3424 221.209 65.4374C221.749 66.2587 223.326 64.8443 224.136 64.0686C227.018 61.2854 230.26 59.0497 234.358 57.4072C243.994 53.5289 246.831 63.1561 238.681 67.3994C237.105 68.2206 227.919 73.3308 225.397 77.0722C223.19 80.3573 221.975 84.9199 224.451 83.9161C226.117 82.8667 226.523 81.1785 227.738 79.3991C233.592 70.7757 248.407 75.7034 253.45 56.7228C258.539 37.4228 227.108 54.8977 222.47 61.6048L222.38 61.5592ZM113.319 75.6577C107.6 71.7795 93.821 78.4866 94.0462 89.5282C94.0912 91.992 95.4872 93.6345 98.369 94.182C100.756 94.6383 103.097 94.182 105.439 93.2695C114.58 89.6194 118.362 78.806 113.319 75.6577ZM101.116 88.9806C96.0275 83.0036 103.412 75.8403 108.906 78.8516C115.976 83.1405 105.484 93.3151 101.116 88.9806ZM142.363 74.2433C141.057 73.1027 136.059 74.3346 134.257 77.4372C132.456 80.631 133.672 82.091 131.556 85.0568C128.449 89.7563 119.758 89.8932 121.199 84.6461C122.595 79.6729 128.224 80.1291 129.034 79.3991C131.195 78.2128 130.52 75.6121 128.854 74.9733C127.053 74.2433 124.171 74.6083 122.235 76.3878C120.388 78.0759 117.597 80.3573 116.201 86.6537C114.895 93.5889 121.784 93.5433 125.837 92.722C131.691 91.5357 136.284 87.475 138.67 82.2736C138.67 82.2736 139.931 79.1253 141.327 77.4372C142.768 75.7946 143.038 74.8365 142.318 74.1521L142.363 74.2433ZM227.828 87.5662C226.433 85.2849 224.271 85.7868 222.74 86.4712C221.209 87.11 219.948 88.2506 219.903 90.1213C219.858 91.6726 220.714 92.9045 223.596 92.9958C226.478 93.087 229.224 89.8019 227.828 87.5662Z" fill="#191718"/>
          <path d="M87.2473 90.8057L87.1887 90.7646C100.743 75.6623 63.832 57.7266 46.0904 66.3043H46.1355C44.9197 66.8975 43.884 67.5363 42.9384 68.2663C35.3284 62.8367 26.8178 59.0041 18.6225 56.9053C-30.3695 44.2668 -50.3625 31.4458 -73.3275 4.89124C-84.5848 -8.20353 -121.959 -70.1641 -225.076 -64.2783C-289.333 -60.5826 -275.149 -20.112 -233.047 -25.5415C-135.513 -38.2257 -109.441 -3.139 -95.2568 14.3815C-69.0947 55.9015 -30.8197 53.9396 10.157 61.4223C22.6301 63.7036 32.3114 67.5362 39.7863 72.0076C30.6453 89.0719 72.7028 122.607 68.0648 103.535C64.5975 90.2582 56.8524 79.5816 47.3062 71.597C48.2518 69.8176 50.2331 68.6313 53.6103 68.2663C73.2431 66.3044 80.4478 79.171 79.8625 87.0187C74.4589 84.8743 69.3706 84.418 67.6145 85.5587C61.9858 89.3 71.1177 96.9242 81.5195 94.0497L81.5736 94.0908C87.5175 98.6078 93.3713 106.364 86.3467 112.478C80.9882 117.223 73.2881 116.721 59.3741 113.619C45.505 110.562 27.1331 102.167 -3.12668 116.493C-17.8063 123.429 -25.3262 134.79 -42.6174 157.055C-71.7064 191.001 -93.1404 194.149 -161.27 199.351C-206.524 202.773 -246.691 226.179 -262.451 241.966C-278.211 257.753 -264.567 291.699 -231.426 277.007C-198.329 262.315 -174.283 233.89 -127.138 228.917C-90.3486 224.993 -51.3531 217.191 -21.6788 160.432C-9.02551 135.93 4.25815 120.143 19.4781 115.626C43.1185 107.551 55.0513 118.729 73.4232 121.421C88.328 123.565 96.2982 120.782 99.5853 113.573V113.619C103.323 105.406 97.6941 97.1021 87.2473 90.8057ZM63.9221 104.494C56.6723 95.7334 48.3419 84.5093 46.8559 76.8897C61.1753 88.3419 64.0572 101.619 63.9221 104.494ZM70.8116 90.9882H70.8566C69.7309 89.8475 69.5507 89.1175 74.9993 90.5319C75.8098 90.7144 76.8004 91.1707 77.9262 91.7639C76.3502 93.2239 73.9186 93.2695 70.8116 90.9882Z" fill="#191718"/>
          <path d="M480.129 -26.6822C450.049 -29.511 425.013 -29.2829 385.837 -10.713C366.88 -1.72458 355.577 14.2447 319.599 27.4307C300.912 34.2746 281.369 34.229 266.014 33.7727C233.232 33.2708 220.354 55.3084 211.708 61.5592C207.701 64.4337 204.549 65.1637 201.307 64.7074C194.913 63.8405 196.669 68.8594 202.162 68.6769C206.575 68.7225 212.924 66.2131 217.202 70.4107C220.985 74.1521 219.318 78.5778 215.941 80.4029C207.07 85.1936 197.974 78.0759 190.815 86.6081C181.224 98.0147 172.938 101.71 158.259 98.7903C158.078 98.0146 158.709 95.3227 159.564 94.9577C164.833 95.2315 179.017 94.5014 191.806 81.9542C197.524 76.3421 208.016 79.3078 209.367 76.6159C210.313 74.7908 208.782 72.6464 205.945 71.7339C202.432 70.5476 198.065 72.5552 193.562 69.8632C185.006 64.7531 191.67 57.2703 199.776 59.5973C217.292 64.6618 220.174 38.1529 245.841 27.9326C265.879 19.9479 297.76 22.9593 320.004 12.009C329.1 7.35506 334.053 3.33995 343.69 -5.60282C364.988 -25.359 382.82 -39.0926 412.449 -48.811C431.137 -54.9249 458.559 -60.8564 481.119 -60.3545C509.353 -59.7157 517.008 -23.2602 480.219 -26.7278L480.129 -26.6822Z" fill="#191718"/>
          <path d="M71.4421 55.6734H70.6766C62.8415 55.6734 61.6257 51.2477 61.6257 48.7838V48.2363C61.6257 45.7725 62.7064 41.438 70.6766 41.438H71.4421C79.2772 41.438 80.493 45.2706 80.493 46.8675V47.05H75.9901C75.9 46.685 75.3596 44.7687 71.0368 44.7687C66.714 44.7687 66.0386 46.6394 66.0386 48.3276V48.5557C66.0386 50.1983 67.1193 52.2971 71.0818 52.2971C75.0444 52.2971 75.9 50.1526 75.9901 49.8789H80.493V50.0614C80.493 51.7952 79.1422 55.6278 71.3971 55.6278L71.4421 55.6734Z" fill="#191718"/>
          <path d="M89.9489 45.1793C95.9378 45.1793 96.9734 47.9169 96.9734 50.1982V50.5176C96.9734 52.799 96.0279 55.6734 89.9489 55.6734H88.6881C83.0144 55.6734 81.6185 52.8446 81.6185 50.5176V50.1982C81.6185 47.9169 82.9693 45.1793 88.643 45.1793H89.9489ZM89.3185 47.8257C86.5267 47.8257 85.7611 49.1032 85.7611 50.3351V50.4264C85.7611 51.567 86.5267 52.9815 89.3185 52.9815C92.1103 52.9815 92.8758 51.567 92.8758 50.4264V50.3351C92.8758 49.1032 92.0653 47.8257 89.3635 47.8257H89.3185Z" fill-rule="evenodd" clip-rule="evenodd" fill="#191718"/>
          <path d="M102.467 55.3996H98.414V45.453H102.467V47.1412C102.917 46.6849 104.313 45.2249 107.105 45.2249H107.24C109.356 45.2249 110.572 46.0918 111.157 47.1868C111.878 46.4568 113.454 45.2249 116.066 45.2249H116.201C119.488 45.2249 120.704 47.2325 120.704 49.1031V55.3996H116.606V50.4719C116.606 49.0119 115.975 48.0081 114.399 48.0081C112.823 48.0081 111.608 49.1488 111.608 50.7001V55.3996H107.51V50.4719C107.51 49.0119 106.88 48.0081 105.258 48.0081C103.637 48.0081 102.467 49.1488 102.467 50.7001V55.4908V55.3996Z" fill="#191718"/>
          <path d="M126.468 55.3996H122.415V45.453H126.468V47.1412C126.918 46.6849 128.314 45.2249 131.106 45.2249H131.241C133.357 45.2249 134.573 46.0918 135.159 47.1868C135.879 46.4568 137.455 45.2249 140.067 45.2249H140.202C143.489 45.2249 144.705 47.2325 144.705 49.1031V55.3996H140.607V50.4719C140.607 49.0119 139.977 48.0081 138.356 48.0081C136.735 48.0081 135.564 49.1488 135.564 50.7001V55.3996H131.466V50.4719C131.466 49.0119 130.836 48.0081 129.215 48.0081C127.594 48.0081 126.423 49.1488 126.423 50.7001V55.4908L126.468 55.3996Z" fill="#191718"/>
          <path d="M154.206 45.1793C159.969 45.1793 161.005 48.0994 161.005 50.5176V51.202H150.288C150.558 52.3427 151.504 53.1183 153.755 53.1183C156.457 53.1183 156.907 52.0689 156.952 51.8408H160.96C160.96 53.2096 160.104 55.6278 154.251 55.6278H153.215C147.992 55.6278 146.326 53.164 146.326 50.5633V50.1526C146.326 47.5975 147.811 45.1793 153.125 45.1793H154.251H154.206ZM153.575 47.5063C151.549 47.5063 150.648 48.1451 150.288 49.1945H156.862C156.592 48.1451 155.647 47.5063 153.575 47.5063Z" fill-rule="evenodd" clip-rule="evenodd" fill="#191718"/>
          <path d="M162.581 55.3996V45.453H166.634V47.1412C167.129 46.6393 168.57 45.2249 171.497 45.2249H171.632C175.054 45.2249 176.405 47.1868 176.405 49.1031V55.3996H172.307V50.4719C172.307 48.9206 171.497 48.0081 169.696 48.0081C167.895 48.0081 166.679 49.1031 166.679 50.7001V55.3996H162.626V55.4452L162.581 55.3996Z" fill="#191718"/>
          <path d="M185.411 55.3996H181.899C180.143 55.3996 179.467 54.3045 179.467 52.5707V48.1906H177.576V45.453H179.467V42.5329H183.475V45.453H185.411V48.1906H183.475V51.7951C183.475 52.3426 183.565 52.662 184.286 52.662H185.411V55.3996Z" fill="#191718"/>
          <path d="M105.394 70.6389H101.882C100.126 70.6389 99.4501 69.5438 99.4501 67.81V63.4299H97.5589V60.6923H99.4501V57.7722H103.458V60.6923H105.394V63.4299H103.458V67.0344C103.458 67.5819 103.548 67.9013 104.268 67.9013H105.394V70.6389Z" fill="#191718"/>
          <path d="M120.659 60.6922V70.6388H116.607V68.9506C116.111 69.4069 114.715 70.8669 111.833 70.8669H111.698C108.321 70.8669 107.06 68.7681 107.06 66.8974V60.7379H111.158V65.6655C111.158 67.1255 111.968 68.1293 113.68 68.1293C115.391 68.1293 116.607 67.0343 116.607 65.4374V60.7379H120.659V60.6922Z" fill="#191718"/>
        </svg>

        <div class="v-ctb-note__body">
          <p class="v-ctb-note__text">
            Tu as entre 16 et 30&nbsp;ans&nbsp;?<br>
            Participe à notre enquête&nbsp;!
          </p>
          <a
            class="v-ctb-note__cta"
            :href="SURVEY_URL"
            target="_blank"
            rel="noopener"
          >Je participe</a>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>





<script lang="ts" setup>
const SURVEY_URL = 'https://survey.questionstar.com/Comment_tu_bouges'

// Component-local on purpose: never persisted, reset on every homepage mount.
const isOpen = ref(true)
</script>





<style lang="scss">
// Not scoped: @font-face is global anyway. The browser only downloads these
// files once text using the family is rendered, i.e. while the note is shown.
@font-face {
  font-family: 'Druk Wide';
  src: url('/font-comment-tu-bouges/DrukWide-Medium.otf') format('opentype');
  font-weight: 500;
  font-display: swap;
}

@font-face {
  font-family: 'CinaGEO';
  src: url('/font-comment-tu-bouges/CinaGEO-Medium.otf') format('opentype');
  font-weight: 500;
  font-display: swap;
}
</style>

<style lang="scss" scoped>
// Values measured on the 390px / 1440px mockups (root font-size is 18px).
//
// Inner sizes go through u(): 1 u = 1rem, except on phones narrower than the 390px
// mockup, where it shrinks with the viewport (18px at 390px → 16.6px at 360px) so
// the logo and text columns keep fitting side by side.
@function u($n) {
  @return calc(#{$n} * var(--v-ctb-note-u));
}

.v-ctb-note {
  --v-ctb-note-u: min(1rem, 4.6154vw); // 4.6154vw = 18px at 390px
  --v-ctb-note-ink: #191718;
  --v-ctb-note-yellow: #EFE80F;

  position: fixed;
  // Above the page, below the nav (101) and the menu backdrop (500).
  z-index: 100;
  top: calc(var(--app-nav__height) + #{u(1.1)});
  right: u(1);
  width: calc(100% - #{u(2)});
  max-width: 26rem;
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  overflow: hidden;
  border-radius: u(.5);
  background: radial-gradient(circle u(14) at 0 0, #EEECBC 10%, var(--v-ctb-note-yellow));
  box-shadow: 0 .25rem 1rem rgba(0, 0, 0, .25);
  color: var(--v-ctb-note-ink);

  @media (min-width: 768px) {
    --v-ctb-note-u: 1rem;

    top: calc(var(--app-nav__height) + 1.75rem);
    right: 2rem;
    width: u(15);
    flex-direction: column;
    align-items: center;
    padding-bottom: u(1.25);
    border-radius: var(--app-radius-small);
    background: radial-gradient(ellipse u(13) u(18) at 0 0, #F8F8E9, var(--v-ctb-note-yellow));
  }
}

.v-ctb-note__close {
  position: absolute;
  z-index: 1;
  top: u(.2);
  left: u(.25);
  display: flex;
  padding: u(.25);
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;

  :deep(svg) {
    width: u(.65);
    height: u(.65);
  }

  @media (min-width: 768px) {
    top: u(.45);
    left: u(.6);

    :deep(svg) {
      width: u(1);
      height: u(1);
    }
  }
}

.v-ctb-note__logo {
  display: block;
  flex-shrink: 0;
  // The lettering's swooshes bleed past the viewBox; the card clips them.
  overflow: visible;
  // Mobile: 0.73 scale, shifted up-left like the mockup.
  width: u(11);
  height: auto;
  margin: u(-.5) 0 0 u(-1);

  @media (min-width: 768px) {
    // Desktop: 1:1 with the 270px card.
    width: 100%;
    margin: 0;
  }
}

.v-ctb-note__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: u(.7);
  // When the card is wider than the 390px mockup (up to the 768px breakpoint), the
  // column hugs the card's right edge and the extra room goes between logo and text.
  // The right padding grows from .6u (~11px at 390px, scaled down below) to ~20px once
  // there is room (100vw - 400px reaches 1.1rem at a 420px viewport). The small left
  // padding is fine: the logo's box already ends with empty space after the "?".
  margin-left: auto;
  padding: u(1.2) clamp(u(.6), 100vw - 400px, 1.1rem) u(.7) u(.4);

  @media (min-width: 768px) {
    align-items: center;
    gap: u(1.7);
    margin-left: 0;
    padding: u(1) u(1) 0;
  }
}

.v-ctb-note__text {
  margin: 0;
  font-family: 'CinaGEO', 'Wallop', sans-serif;
  font-weight: 500;
  font-size: u(.65);
  line-height: 1.3;

  @media (min-width: 768px) {
    font-size: u(.95);
    line-height: 1.4;
    text-align: center;
  }
}

.v-ctb-note__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: u(7.3);
  height: u(1.45);
  border: 2px solid var(--v-ctb-note-ink);
  border-radius: u(.35);
  font-family: 'Druk Wide', 'Wallop', sans-serif;
  font-weight: 500;
  font-size: u(.66);
  line-height: 1;
  color: inherit;
  text-decoration: none;
  transition: background-color .2s, color .2s;

  &:hover,
  &:focus-visible {
    background-color: var(--v-ctb-note-ink);
    color: var(--v-ctb-note-yellow);
  }

  @media (min-width: 768px) {
    width: u(10.4);
    height: u(2.8);
    border-width: 3px;
    border-radius: u(.6);
    font-size: u(1);
  }
}

.v-ctb-note-leave-active {
  transition: opacity .2s ease, transform .2s ease;
}

.v-ctb-note-leave-to {
  opacity: 0;
  transform: translate3d(0, -.5rem, 0);
}
</style>
