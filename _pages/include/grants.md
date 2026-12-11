<section class="research-grants" aria-labelledby="research-grants-title">
  <h1 id="research-grants-title">🔬 Research Grants</h1>

  <style>
    .research-grants #research-grants-title {
      font-size: 26px;
    }
    .research-grants .grant-box {
      display: flex;
      margin: 1rem 0;
      max-width: 900px;
      border: 1px solid #e2e2e2;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    }
    .research-grants .grant-box-image {
      flex: 0 0 200px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      border-right: 1px solid #eee;
      background: #fff;
    }
    .research-grants .grant-logo {
      --logo-size: 132px;
      position: relative;
      width: var(--logo-size);
      height: var(--logo-size);
      overflow: hidden;
    }
    .research-grants .grant-logo img {
      position: absolute;
      left: 0;
      top: calc(var(--logo-size) * -20 / 333);
      width: calc(var(--logo-size) * 1895 / 333);
      height: auto;
      max-width: none;
      margin: 0;
    }
    .research-grants .grant-box-text {
      flex: 1;
      min-width: 0;
      align-self: center;
      padding: 1rem;
    }
    .research-grants .grant-box-text p {
      margin: 0.3rem 0;
    }
    .research-grants .grant-program {
      color: #646b74;
      font-size: 16px;
    }
    .research-grants .grant-title {
      font-size: 18px;
      line-height: 1.5;
      overflow-wrap: break-word;
    }
    .research-grants .grant-box-text .grant-period {
      margin-top: 0.9rem;
      font-size: 16px;
      font-variant-numeric: tabular-nums;
    }
    .research-grants .grant-period-label {
      display: block;
      margin-bottom: 0.15rem;
      color: #646b74;
    }
    @media (max-width: 520px) {
      .research-grants #research-grants-title {
        font-size: 24px;
      }
      .research-grants .grant-box-image {
        flex-basis: 108px;
        padding: 0.65rem;
      }
      .research-grants .grant-logo {
        --logo-size: 86px;
      }
      .research-grants .grant-box-text {
        padding: 0.8rem;
      }
      .research-grants .grant-title {
        font-size: 17px;
      }
    }
  </style>

  <div class="grant-box">
    <div class="grant-box-image">
      <div class="grant-logo">
        <img src="/images/grants/nsfc-logo.jpg" alt="National Natural Science Foundation of China emblem">
      </div>
    </div>
    <div class="grant-box-text">
      <p class="grant-program">NSFC Doctoral Student Project</p>
      <p class="grant-title"><strong>Modeling Multi-omics State Evolution and Generalization of Cells under Sequential Perturbations</strong></p>
      <p class="grant-period"><span class="grant-period-label">Project period</span><time datetime="2027-01-01">2027.01.01</time> – <time datetime="2028-12-31">2028.12.31</time></p>
    </div>
  </div>
</section>
