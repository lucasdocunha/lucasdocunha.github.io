// Citações dos artigos publicados (iguais nos dois idiomas).
// SIBGRAPI: BibTeX de https://www.ppgia.pucpr.br/~rayson/ · SMC: dados do Crossref.

export interface Citation {
  bibtex: string;
  links: { label: string; href: string }[];
}

export const sibgrapi2026: Citation = {
  bibtex: `@inproceedings{cunha2026benchmarking,
  title = {Benchmarking Spatial, Spectral, and Self-Supervised Cues for Face Forgery Detection under Realistic Degradation},
  author = {Lucas {Cunha} and Lucas {Sotomaior} and Lucas {Gasperin} and Beatriz {Caldas} and Eduardo {Pianovski} and Rayson {Laroca}},
  year = {2026},
  month = {Sept},
  booktitle = {Conference on Graphics, Patterns and Images (SIBGRAPI)},
  pages = {1-6},
  doi = {10.1109/SIBGRAPI72550.2026.11799187}
}`,
  links: [
    { label: 'IEEE Xplore', href: 'https://doi.org/10.1109/SIBGRAPI72550.2026.11799187' },
    { label: 'arXiv', href: 'https://arxiv.org/abs/2609.01511' },
    { label: 'PDF', href: 'https://raysonlaroca.github.io/papers/cunha2026benchmarking.pdf' },
    { label: 'Slides', href: 'https://raysonlaroca.github.io/presentations/cunha2026benchmarking.pdf' },
  ],
};

export const smc2026: Citation = {
  // "Sobrenome, Nome": sem a vírgula o BibTeX leria "de Oliveira Cunha" como sobrenome
  bibtex: `@inproceedings{cunha2026ensemble,
  title = {An Ensemble-Based Self-Taught Learning Approach for Parking Space Classification Under Limited Data},
  author = {{Cunha}, Lucas de Oliveira and {Gotz}, Joelton Deonei and {de Almeida}, Paulo Lisboa and {Hochuli}, Andre Gustavo},
  year = {2026},
  month = {Oct},
  booktitle = {IEEE International Conference on Systems, Man, and Cybernetics (SMC)},
  pages = {244-249},
  doi = {10.1109/SMC63593.2026.11789069}
}`,
  links: [
    { label: 'IEEE Xplore', href: 'https://doi.org/10.1109/SMC63593.2026.11789069' },
    { label: 'arXiv', href: 'https://arxiv.org/abs/2609.03258' },
    { label: 'PDF', href: 'https://arxiv.org/pdf/2609.03258' },
  ],
};
