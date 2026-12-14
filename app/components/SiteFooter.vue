<script setup lang="ts">
import {
  faDiscord,
  faFacebook,
  faGithub,
  faInstagram,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const { recovery = false } = defineProps<{ recovery?: boolean }>();
const { t, locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const base = useRuntimeConfig().app.baseURL;
const logoBase = `${base}footer/`;
type LocaleCode = Parameters<typeof switchLocalePath>[0];
const localeLink = (code: LocaleCode) =>
  recovery ? (code === "en" ? `${base}en/` : base) : switchLocalePath(code);
const archiveYears = computed(() => [
  {
    year: "2026",
    href:
      locale.value === "en"
        ? "https://twbronycon.org/2026/en/"
        : "https://twbronycon.org/2026/",
  },
]);

const partners = [
  {
    name: "Bronyfestival",
    href: "https://bronyfestival.com/",
    logo: "bf.avif",
    height: 128,
  },
  {
    name: "CSBC",
    href: "https://csbronycarnival.com/",
    logo: "csbc.avif",
    height: 108,
  },
  {
    name: "MLPCON.INFO",
    href: "https://mlpcon.info/",
    logo: "mlpcon.avif",
    height: 71,
  },
  {
    name: "MalangPony",
    href: "https://malangpony.com/",
    logo: "MPN.avif",
    height: 46,
  },
  {
    name: "Norse Horse Con",
    href: "https://www.norsehorsecon.eu/",
    logo: "nhc.avif",
    height: 41,
  },
];

const socials = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@TWBronyCon2",
    icon: faYoutube,
  },
  { name: "Discord", href: "https://discord.gg/k83NMPUKxG", icon: faDiscord },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61583292256078",
    icon: faFacebook,
  },
  { name: "X", href: "https://x.com/TWBronycon2", icon: faXTwitter },
  {
    name: "Instagram",
    href: "https://www.instagram.com/taiwanbronycon2",
    icon: faInstagram,
  },
  {
    name: "GitHub",
    href: "https://github.com/TW-BronyCon/2027-Manesite",
    icon: faGithub,
  },
];
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="top">
        <div class="brand">
          <nav class="links" :aria-label="t('footer.partners')">
            <NuxtLink
              class="icon-link"
              :to="localeLink(locale)"
              :external="recovery"
            >
              <img
                class="logo"
                :src="`${logoBase}text-logo-clear.avif`"
                alt="TWBC"
                width="128"
                height="98"
              />
            </NuxtLink>
            <a
              v-for="link in partners"
              :key="link.href"
              class="icon-link"
              :href="link.href"
              :title="link.name"
            >
              <img
                class="logo"
                :src="logoBase + link.logo"
                :alt="link.name"
                width="128"
                :height="link.height"
              />
            </a>
          </nav>
          <nav class="links" :aria-label="t('footer.language')">
            <NuxtLink
              v-for="language in locales"
              :key="language.code"
              class="language-link text-link"
              :to="localeLink(language.code)"
              :external="recovery"
              :lang="language.language"
              :hreflang="language.language"
            >
              {{ language.name }}
            </NuxtLink>
          </nav>
        </div>
        <nav class="links" :aria-label="t('footer.social')">
          <a
            v-for="link in socials"
            :key="link.href"
            class="icon-link"
            :href="link.href"
            :aria-label="link.name"
            :title="link.name"
          >
            <FooterIcon :icon="link.icon" />
          </a>
          <a
            class="icon-link"
            href="mailto:twbronycon2@gmail.com"
            :aria-label="t('footer.email')"
            :title="t('footer.email')"
          >
            <FooterIcon :icon="faEnvelope" />
          </a>
        </nav>
      </div>
      <div class="bottom">
        <p>{{ t("footer.copyright") }}</p>
        <nav class="archives" :aria-label="t('footer.archives')">
          <h2 class="archive-title">{{ t("footer.archives") }}</h2>
          <ul class="archive-years">
            <li v-for="archive in archiveYears" :key="archive.year">
              <a class="archive-link text-link" :href="archive.href">{{
                archive.year
              }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  color: #fff;
  background: linear-gradient(#0b1a3d99, #0b1639e6 80%, #0b1333);
  padding: 1.5rem;
  font-size: 0.875rem;
}

.container {
  max-inline-size: 74rem;
  margin-inline: auto;
}

.top,
.bottom,
.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
}

.top,
.bottom {
  justify-content: space-between;
  align-items: flex-end;
}

.links {
  align-items: center;
}

.brand {
  display: grid;
  gap: 0.75rem;
}

.bottom {
  border-block-start: 1px solid #ffffff24;
  margin-block-start: 1rem;
  padding-block-start: 1rem;
}

.bottom p {
  margin: 0;
}

.footer a {
  color: inherit;
}

.text-link {
  text-decoration: none;
  transition:
    color 0.2s ease,
    text-shadow 0.2s ease;
}

.text-link:hover {
  color: #d0f4ff;
  text-shadow: 0 0 0.65em #a5ecff;
}

.language-link[aria-current="page"] {
  font-weight: 700;
  text-shadow: 0 0 0.65em #a5ecff;
}

.archive-link,
.icon-link {
  display: inline-grid;
  place-items: center;
  min-inline-size: 2.75rem;
  min-block-size: 2.75rem;
  border-radius: 0.5rem;
  transition:
    color 0.2s ease,
    filter 0.2s ease;
}

.archives {
  display: grid;
  gap: 0.25rem;
}

.archive-title {
  margin: 0;
  font-size: inherit;
  font-weight: 600;
}

.archive-years {
  display: flex;
  flex-wrap: wrap;
  gap: 0.125rem 0.375rem;
  max-inline-size: 22rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.archive-link {
  padding-inline: 0.375rem;
}

.icon-link:hover {
  color: #d0f4ff;
  filter: drop-shadow(0 0 0.55rem #a5ecff);
}

.footer a:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.logo {
  inline-size: 2.5rem;
  block-size: 2rem;
  object-fit: contain;
}

@media (max-width: 40rem) {
  .top,
  .bottom {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .top {
    gap: 1.25rem;
  }

  .brand {
    justify-items: center;
  }

  .links {
    justify-content: center;
  }

  .bottom {
    gap: 0.75rem;
  }

  .archive-years {
    justify-content: center;
    max-inline-size: none;
  }
}
</style>
