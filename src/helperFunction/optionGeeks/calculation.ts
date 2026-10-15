// ===== TYPES =====

type Numeric = number;

interface ImpliedVolatilityParams {
  marketPrice: number;
  S: number; // Spot price
  K: number; // Strike price
  r: number; // Risk-free rate
  T: number; // Time to maturity (in years)
  isCall?: boolean;
  maxIter?: number;
  tol?: number;
}

// ===== NORMAL DISTRIBUTION HELPERS =====

// PDF: N'(x)
export function normalPDF(x: Numeric): Numeric {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

// CDF: N(x) using approximation
export function normalCDF(x: Numeric): Numeric {
  const k: number = 1 / (1 + 0.2316419 * Math.abs(x));

  const a1: number = 0.31938153;
  const a2: number = -0.356563782;
  const a3: number = 1.781477937;
  const a4: number = -1.821255978;
  const a5: number = 1.330274429;

  const poly: number =
    a1 * k +
    a2 * Math.pow(k, 2) +
    a3 * Math.pow(k, 3) +
    a4 * Math.pow(k, 4) +
    a5 * Math.pow(k, 5);

  const approx: number = 1 - normalPDF(x) * poly;

  return x >= 0 ? approx : 1 - approx;
}

// ===== d1 and d2 =====

export function d1(
  S: Numeric,
  K: Numeric,
  r: Numeric,
  sigma: Numeric,
  T: Numeric,
): Numeric {
  return (
    (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * Math.sqrt(T))
  );
}

export function d2(
  S: Numeric,
  K: Numeric,
  r: Numeric,
  sigma: Numeric,
  T: Numeric,
): Numeric {
  return d1(S, K, r, sigma, T) - sigma * Math.sqrt(T);
}

// ===== OPTION PRICING =====

export function callPrice(
  S: Numeric,
  K: Numeric,
  r: Numeric,
  sigma: Numeric,
  T: Numeric,
): Numeric {
  const D1: number = d1(S, K, r, sigma, T);
  const D2: number = d2(S, K, r, sigma, T);

  return S * normalCDF(D1) - K * Math.exp(-r * T) * normalCDF(D2);
}

export function putPrice(
  S: Numeric,
  K: Numeric,
  r: Numeric,
  sigma: Numeric,
  T: Numeric,
): Numeric {
  const D1: number = d1(S, K, r, sigma, T);
  const D2: number = d2(S, K, r, sigma, T);

  return K * Math.exp(-r * T) * normalCDF(-D2) - S * normalCDF(-D1);
}

// ===== DELTA =====

export function callDelta(
  S: Numeric,
  K: Numeric,
  r: Numeric,
  sigma: Numeric,
  T: Numeric,
): Numeric {
  return normalCDF(d1(S, K, r, sigma, T));
}

export function putDelta(
  S: Numeric,
  K: Numeric,
  r: Numeric,
  sigma: Numeric,
  T: Numeric,
): Numeric {
  return normalCDF(d1(S, K, r, sigma, T)) - 1;
}

// ===== GAMMA =====

export function gamma(
  S: Numeric,
  K: Numeric,
  r: Numeric,
  sigma: Numeric,
  T: Numeric,
): Numeric {
  const D1: number = d1(S, K, r, sigma, T);
  return normalPDF(D1) / (S * sigma * Math.sqrt(T));
}

// ===== VEGA =====

export function vega(
  S: Numeric,
  K: Numeric,
  r: Numeric,
  sigma: Numeric,
  T: Numeric,
): Numeric {
  const D1: number = d1(S, K, r, sigma, T);
  return S * normalPDF(D1) * Math.sqrt(T);
}

// ===== IMPLIED VOLATILITY (Newton-Raphson) =====

export function impliedVolatility(params: ImpliedVolatilityParams): Numeric {
  const {
    marketPrice,
    S,
    K,
    r,
    T,
    isCall = true,
    maxIter = 100,
    tol = 1e-5,
  } = params;

  let sigma: number = 0.2; // initial guess

  for (let i: number = 0; i < maxIter; i++) {
    const price: number = isCall
      ? callPrice(S, K, r, sigma, T)
      : putPrice(S, K, r, sigma, T);

    const diff: number = price - marketPrice;

    if (Math.abs(diff) < tol) return sigma;

    const v: number = vega(S, K, r, sigma, T);

    sigma = sigma - diff / v;

    if (sigma <= 0) sigma = tol;
  }

  return sigma;
}
