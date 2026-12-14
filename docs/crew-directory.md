# Mane Roster

[Mane Roster](https://github.com/TW-BronyCon/mane-roster) is TWBC's shared crew
directory repository. Its GitHub Pages workflow is deployed with a non-personal
proof image; no volunteer profiles or rosters have been published there.
The 2027 site remains a teaser and has no crew page or roster export.

## Who owns what

- **Directory maintainers** assign each volunteer an opaque, permanent TWBC ID.
  Never derive it from a name, Discord account, or email, and never reuse it.
  `profiles/<twbc-id>.json` keeps numbered, approved profile revisions: a public
  display name and an optional avatar digest. Add a revision instead of editing
  one already used by a roster. Names need not be unique.
- **Year leads** approve `rosters/<year>.json`: ordered groups with a stable group
  key, labels in Traditional Chinese and English, and ordered members pinned to
  a TWBC ID **and** a profile revision. A person can be credited in multiple
  groups by explicit assignment. The roster, not the profile list or Discord
  roles, determines who appears. Freeze the final roster at a recorded commit.
  Later corrections or withdrawals require a separately reviewed revision and
  an intentional redeploy; profile changes for a new year do not update old years.
- **Annual site maintainers** own rendering and deployment. They accept a
  reviewed export and record its source; they do not edit shared profiles or
  sync changes back to the directory.

Treat the `mane-roster` Git repository, including PRs and history, as public.
Commit only approved public-facing names, images and credits, plus opaque IDs
and other technical metadata. Keep consent records, contact details, Discord
IDs and any account mappings, bot tokens, and unapproved drafts outside public
repos and artifacts. Use an approved upload such as a portrait, illustration,
or icon; an approved copy of a Discord avatar is optional. With no approved
image, omit it. No Discord account or Gravatar is required.

## Hosting and export contract (v1)

`mane-roster` is a public GitHub Pages project site, with Pages set to
**GitHub Actions**. It [inherits the organization's custom domain][pages-domain]
from `TW-BronyCon/tw-bronycon.github.io`; leave the project custom domain unset.
The sole public asset base is `https://twbronycon.org/mane-roster/`. No changes
are needed to apex DNS, the apex Pages artifact, or the annual deployments.
Before onboarding a consumer, confirm the project serves a known asset at that
exact HTTPS base. The Pages artifact contains only approved static images.

Store optimized, metadata-stripped WebP images at `avatars/<sha256>.webp`, using
64 lowercase hex digits for the SHA-256 of the served bytes. Use this path
relative to the asset base. Never replace bytes in place or point a roster at a
mutable alias. Keep older non-withdrawn files available for frozen exports and
rollbacks; publish a new digest for any changed image.

The directory exporter writes `exports/<year>.json` from the pinned revisions,
preserving roster order. A v1 export is a UTF-8 JSON array of groups:

```json
[
  {
    "groupName": { "zh": "志工組", "en": "Volunteers" },
    "members": [{ "name": "Approved display name" }]
  }
]
```

`groupName.zh`, `groupName.en` and each `name` are nonempty plain text. A member
may also have `avatar`: an absolute HTTPS URL under the asset base with the
versioned path above and no query or fragment. Omit the key when absent. Do not
export IDs, revision numbers, role IDs, or other profile data in the array.

A shared consumer commits that array as `app/content/crew.json`, alongside
`app/content/crew.source.json` recording the year, `schemaVersion: 1`, and full
`TW-BronyCon/mane-roster` commit SHA from which the export was copied. Local
Nuxt development, GitHub Pages production (`/2026/`, `/2027/`), and Cloudflare
previews (normally `/`) all read the same file from their checkout. There is no
build-time or runtime roster API, KV snapshot, Discord query, or image download
by the build. A visitor's browser requests the shared image URL unchanged; do
not pass it through a Nuxt image service or prefix the year's base path. Missing
or failed images use the site's local default; a missing or invalid roster is
an error, not an empty roster fallback.

The frozen **local** 2026 export is an explicit exception: it can include
leading-slash `/img/...` paths for approved images committed under `public/img/`.
Resolve those paths against the Nuxt base so they work both at `/2026/` and on
root previews. Shared exports never contain these paths; migration to hosted
images is a separate opt-in change, not a requirement for archiving 2026.

## Release order and checks

1. A year lead confirms the member's public credit and image approval. If used,
   run Discord import only on demand in a restricted environment. It proposes a
   name or avatar for review; it cannot publish, change group membership, or
   remove a person who leaves Discord. An import failure leaves approved data
   untouched.
2. Review directory changes and regenerate the export in the same PR. Directory
   checks reject malformed or extra fields, missing profile revisions, duplicate
   IDs within a group, duplicate group keys, missing labels/names, and dangling
   or withdrawn assets. Verify images decode as WebP, fit agreed size limits,
   and match their filename digest. Regeneration must match the committed export
   byte for byte. A freeze requires approval from both the year lead and a
   directory maintainer for any later roster correction.
3. Merge and deploy all approved, non-withdrawn images from `mane-roster`.
   Wait for Pages and fetch each newly referenced URL directly: require HTTP
   200, WebP content and the expected digest. Only then copy the export from the
   reviewed commit and open the annual-site PR (including its source record).
   When publication fails, leave consumers pinned and fix the asset deployment.
4. In the annual PR, check the copy against the recorded source and review the
   rendered name, group and image changes. Annual CI validates the checked-in
   schema, approved URL pattern, and any legacy local files without network
   access to crew services. For crew updates, preview both locales under the
   production year base and preview root; verify the correct members, image
   loads and default avatars. Asset availability is checked before adoption,
   not during every site build.

Start with manual copy PRs. Automation can later propose a PR from a successful
asset release, but must not merge it, change frozen years by default, or create
any dependency from annual builds back to the directory.

## Bootstrap and recovery

- **2026:** Use the reviewed, checked-in archive snapshot as the starting point,
  including VAC as an explicit credit independent of Discord. Register profiles
  and approved images from that snapshot when the directory is set up, then
  record its 2026 freeze. Keep the archive's local snapshot unless the year lead
  approves a hosted export that preserves its credits, labels, order and images.
- **New years:** Open an explicit roster for the year, choose approved profile
  revisions, and follow the release order when its crew page is ready. Do not
  copy the previous year's membership automatically.
- **Ordinary rollback:** Revert the annual export and its source record together
  and redeploy the affected site(s). Check that all assets are still allowed and
  available, and never roll back past a withdrawal. If Pages needs a repair,
  redeploy the retained asset set including assets used by newer consumers;
  deploying an old artifact wholesale could break those URLs.
- **Withdrawal or rights takedown:** Directory and year maintainers coordinate a
  priority correction across every affected year, including frozen and locally
  hosted copies. Record withdrawn assets and disallowed credits in the restricted
  approval record and block reuse in release review. Remove the affected file
  from the shared Pages deployment promptly (do not overwrite the digest URL),
  correct the directory and exports, and redeploy the affected sites with the
  credit removed or an approved substitute. Verify the old URL no longer serves
  the file and affected pages no longer expose the withdrawn material; retire
  affected preview deployments wherever possible. If needed, request provider
  cache or repository-history removal, and do not promise erasure from forks,
  caches or downloads.

[pages-domain]: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages#using-a-custom-domain-across-multiple-repositories
