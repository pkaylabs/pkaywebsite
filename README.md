# PKay Software Consultancy

The marketing website for PKay Software Consultancy, an Accra-based software company building high-performance web products for teams worldwide.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Production

Pushes to `main` run lint and build the static site in GitHub Actions. The
`pkay-production` environment is restricted to that branch. Its
`PKAY_KNOWN_HOSTS` pin and `PKAY_PUBLISH_KEY` are specific to this deployment.
Do not use an admin key or fetch host keys in the workflow.

On the Stockora host, Nginx serves `/srv/pkaylabs/site/current`. The
`pkay-publish` account has a restricted SSH command, `/usr/local/bin/pkay-publish`.
It stages a tar stream under `/srv/pkaylabs/site/releases/<commit>`, switches the
symlink atomically, and checks the HTML and bundled assets over HTTPS. A failed
origin check switches back to the prior release. To roll back a bad site change,
revert the change on `main` and verify the resulting Actions run.

The root-owned publisher (`deploy/publish.py`) and Nginx site
(`deploy/nginx.conf`) are provisioned separately. Site releases do not modify
them or restart any services. The Certbot renewal timer uses HTTP validation
under `/srv/pkaylabs/acme` for the apex and `www`. Test the PKay certificate
alone with `sudo certbot renew --cert-name pkaylabs.com --dry-run --no-directory-hooks`.
