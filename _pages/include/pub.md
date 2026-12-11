<!-- ===== Publications with All Styled Conference Labels ===== -->

<h1>📃 Publications</h1>
<p><strong>&dagger; Equal Contribution</strong></p>


<!-- Publication Statistics Cards -->
<!-- Publication Statistics Cards -->
<div class="pub-stats-cards">
  <div class="pub-stats-card">
    <div class="pub-stats-card__number">21</div>
    <div class="pub-stats-card__label">CCF-A &amp; Nature Portfolio</div>
    <div class="pub-stats-card__roles">
      <span class="pub-stats-card__role"><strong>4</strong> First author</span>
      <span class="pub-stats-card__role"><strong>4</strong> Co-first author</span>
      <span class="pub-stats-card__role"><strong>13</strong> Co-author</span>
    </div>
  </div>

  <div class="pub-stats-card">
    <div class="pub-stats-card__number">5</div>
    <div class="pub-stats-card__label">SCI-Q1/CCF-A WS/CCF-B</div>
    <div class="pub-stats-card__roles">
      <span class="pub-stats-card__role"><strong>2</strong> Co-first author</span>
      <span class="pub-stats-card__role"><strong>3</strong> Co-author</span>
    </div>
  </div>

  <div class="pub-stats-card">
    <div class="pub-stats-card__number" id="total_cit">108</div>
    <div class="pub-stats-card__label">Citations</div>
    <div class="pub-stats-card__sub">Google Scholar</div>
  </div>

  <div class="pub-stats-card">
    <div class="pub-stats-card__number">3</div>
    <div class="pub-stats-card__label">
      <span class="rainbow-spotlight" aria-label="Oral">
        <span style="--i:0">O</span>
        <span style="--i:1">R</span>
        <span style="--i:2">A</span>
        <span style="--i:3">L</span>
      </span>
      <!-- <span class="rainbow-spotlight" aria-label="Spotlight">
        <span style="--i:5">S</span>
        <span style="--i:6">P</span>
        <span style="--i:7">O</span>
        <span style="--i:8">T</span>
        <span style="--i:9">L</span>
        <span style="--i:10">I</span>
        <span style="--i:11">G</span>
        <span style="--i:12">H</span>
        <span style="--i:13">T</span>
      </span> -->
    </div>
    <div class="pub-stats-card__sub">ICML, AAAI, KDD</div>
  </div>
</div>

<style>
  .pub-stats-cards {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin: 0.75rem 0 1.25rem;
  }
  .pub-stats-card {
    flex: 1;
    min-width: 120px;
    padding: 0.75rem 1rem;
    border: 1px solid #e8e8e8;
    border-radius: 8px;
    background: #fafafa;
    text-align: center;
  }
  .pub-stats-card__number {
    font-size: 1.8rem;
    font-weight: 700;
    line-height: 1.2;
    color: #111;
  }
  .pub-stats-card__label {
    font-size: 0.9rem;
    font-weight: 600;
    color: #333;
    margin-top: 0.15rem;
  }
  .pub-stats-card__sub {
    font-size: 0.72rem;
    color: #999;
    margin-top: 0.15rem;
  }
  .pub-stats-card__roles {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.25rem;
    margin-top: 0.45rem;
  }
  .pub-stats-card__role {
    display: inline-flex;
    align-items: baseline;
    gap: 0.25rem;
    padding: 0.18rem 0.45rem;
    border-radius: 999px;
    background: #edf1f6;
    color: #364459;
    font-size: 0.72rem;
    line-height: 1.25;
    white-space: nowrap;
  }
  .pub-stats-card__role strong {
    color: #1b2b40;
    font-variant-numeric: tabular-nums;
  }
  .paper-box-image {
  position: relative;
  aspect-ratio: 2 / 1;
  overflow: hidden;
}
.paper-box-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>


<div class="pub-filter" role="tablist" aria-label="Filter publications by domain">
  <button class="pub-filter__btn is-active" role="tab" aria-selected="true" data-filter="all">All</button>
  <button class="pub-filter__btn" role="tab" aria-selected="false" data-filter="De novo Peptide Sequencing">De novo Peptide Sequencing</button>
  <button class="pub-filter__btn" role="tab" aria-selected="false" data-filter="Graph Neural Networks">Graph Neural Networks</button>
  <button class="pub-filter__btn" role="tab" aria-selected="false" data-filter="AI Virtual Cell">AI Virtual Cell</button>
  <!-- <span class="pub-filter__count" aria-live="polite"></span> -->
    <button class="pub-filter__btn" role="tab" aria-selected="false" data-filter="Video">Video</button>
  <span class="pub-filter__count" aria-live="polite"></span>
</div>

<style>
  .pub-filter {display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin:1rem 0 1.25rem;}
  .pub-filter__btn {padding:.4rem .8rem;border:1px solid #e2e2e2;border-radius:999px;background:#fff;font-size:.9rem;cursor:pointer;transition:transform .04s ease-in-out, background .2s, border-color .2s;}
  .pub-filter__btn:is(:hover,:focus-visible){transform:translateY(-1px);border-color:#cfcfcf;outline:none;}
  .pub-filter__btn.is-active{background:#111;color:#fff;border-color:#111;}
  .paper-box.is-hidden{display:none!important;}
  .pub-filter__count{margin-left:auto;font-size:.9rem;color:#666;}
  .paper-box-text p{margin:.3rem 0;}

  .conference-label {
    position: absolute;
    top: 10px;
    left: -5px;
    background-color: #2c3e50;
    color: white;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 0.85em;
    font-weight: 600;
    letter-spacing: 0.5px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    z-index: 1;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    font-style: italic;
  }
  .conference-label:hover {
    background-color: #34495e;
    transition: background-color 0.2s ease;
  }
  .paper-box-image {position: relative;}
</style>

<!-- Example entries -->
<div class='paper-box' data-author-role="first" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">KDD 2027</span>
    <img src="../images/kdd27/VirtualCeLLM.png" alt="Overview of the VirtualCeLLM benchmark" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://jingbo02.github.io/"><strong>VirtualCeLLM: A Comprehensive Benchmark for Large Language Models in Cellular Biology</strong></a></p>
    <p><strong><u>Jingbo Zhou</u></strong>, Chang Yu, Zhongqi Wang, Mutian Hong, Zhuoli Ouyang, Jun Xia, Cheng Tan, Zhen Lei, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">Nature Communications</span>
    <img src="../images/natcomm26/rnavirus.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://www.nature.com/articles/s41467-026-77183-y"><strong>Deep learning coupled with scalable domain-specific structural validation expands RNA virus discovery from metatranscriptomes</strong></a></p>
    <p>Gaoyang Luo, Zelin Zang, Ling Yuan, <strong><u>Jingbo Zhou</u></strong>, Ao Dong, Yufei Huang, Stan Z. Li, Feng Ju</p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="Graph Neural Networks">
  <div class='paper-box-image'>
    <span class="conference-label">NeurIPS 2026</span>
    <img src="../images/nips26/lorec.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://arxiv.org/abs/2604.17897"><strong>LoReC: Rethinking Large Language Models for Graph Data Analysis</strong></a></p>
    <p>Hongyu Zhan, Qixin Wang, Yusen Tan, Haitao Yu, <strong><u>Jingbo Zhou</u></strong>, Shuai Chen, Jia Li, Xiao Tan, Jun Xia</p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="Graph Neural Networks">
  <div class='paper-box-image'>
    <span class="conference-label">Pattern Recognition</span>
    <img src="../images/pr/graph_teachers.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://doi.org/10.2139/ssrn.6795461"><strong>Graph Transformers and Graph Neural Networks Are Good Teachers for Each Other</strong></a></p>
    <p>Yunfan Liu, Lirong Wu, Zihan Liu, Yufei Huang, <strong><u>Jingbo Zhou</u></strong>, Changxi Chi, Shaorong Chen, Chang Yu, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="cofirst" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">ICML 2026 Workshop</span>
    <img src="../images/preprint/VCWM.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://www.researchsquare.com/article/rs-10404367/v1"><strong>What Makes a Virtual Cell a World Model? Three
Gaps, Three Experiments, and a Roadmap</strong></a></p>
    <p><strong>VCWorldModel Team</strong></p>
  </div>
</div>


<div class='paper-box' data-author-role="first" data-domain="De novo Peptide Sequencing">
  <div class='paper-box-image'>
    <span class="conference-label">NeurIPS 2024</span>
    <img src="../images/nips24/novobench.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://arxiv.org/abs/2406.11906"><strong>NovoBench: Benchmarking Deep Learning-based <em>De Novo</em> Sequencing Methods in Proteomics</strong></a></p>
    <p><strong><u>Jingbo Zhou&dagger;</u></strong>, Shaorong Chen&dagger;, Jun Xia&dagger;, Sizhe Liu, Tianze Ling, Wenjie Du, Yue Liu, Jianwei Yin, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="first" data-domain="Graph Neural Networks">
  <div class='paper-box-image'>
    <span class="conference-label">WWW 2026</span>
    <img src="../images/www26/vecformer.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://jingbo02.github.io/"><strong>VecFormer: Towards Efficient and Generalizable Graph Transformer with Graph Token Attention</strong></a></p>
    <p><strong><u>Jingbo Zhou&dagger;</u></strong>, Jun Xia&dagger;, Chang Yu&dagger;, Siyuan Li, Yunfan Liu, Wenjun Wang, Yufei Huang, Changxi Chi, Mutian Hong, Zhuoli Ouyang, Shu Wang, Zhongqi Wang, Xingyu Wu, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="first" data-domain="Graph Neural Networks">
  <div class='paper-box-image'>
    <span class="conference-label">NeurIPS 2024</span>
    <img src="../images/nips24/psnr.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://neurips.cc/virtual/2024/poster/94864"><strong>Deep Graph Neural Networks via Posteriori-Sampling-based Node-Adaptative Residual Module</strong></a></p>
    <p><strong><u>Jingbo Zhou&dagger;</u></strong>, Yixuan Du&dagger;, Ruqiong Zhang&dagger;, Jun Xia, Zhizhi Yu, Zelin Zang, Di Jin, Carl Yang, Rui Zhang, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="cofirst" data-domain="De novo Peptide Sequencing">
  <div class='paper-box-image'>
    <span class="conference-label">NeurIPS 2024</span>
    <img src="../images/nips24/adanovo.PNG" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://arxiv.org/abs/2403.07013"><strong>AdaNovo: Adaptive <em>De Novo</em> Peptide Sequencing with Conditional Mutual Information</strong></a></p>
    <p>Jun Xia&dagger;, Shaorong Chen&dagger;, <strong><u>Jingbo Zhou&dagger;</u></strong>, Xiaojun Shan, Wenjie Du, Zhangyang Gao, Cheng Tan, Bozhen Hu, Jiangbin Zheng, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="cofirst" data-domain="De novo Peptide Sequencing">
  <div class='paper-box-image'>
    <span class="conference-label">ICLR 2025</span>
    <img src="../images/nips24/searchnovo.PNG" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://openreview.net/pdf?id=MfphfLFhD4"><strong>Bridging the Gap between Database Search and <em>De Novo</em> Peptide Sequencing with SearchNovo</strong></a></p>
    <p>Jun Xia&dagger;, Sizhe Liu&dagger;, <strong><u>Jingbo Zhou&dagger;</u></strong>, Shaorong Chen, hongxin xiang, Zicheng Liu, Yue Liu, Stan Z. Li <span style="color:red"><br>🔥 NeurIPS 2024 AIDrugX Spotlight</span></p>
  </div>
</div>

<div class='paper-box' data-author-role="cofirst" data-domain="De novo Peptide Sequencing">
  <div class='paper-box-image'>
    <span class="conference-label">ICLR 2025</span>
    <img src="../images/iclr25/ReNovo.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://openreview.net/forum?id=uQnvYP7yX9"><strong>ReNovo: Retrieval-Based <em>De Novo</em> Mass Spectrometry Peptide Sequencing</strong></a></p>
    <p>Shaorong Chen&dagger;, Jun Xia&dagger;, <strong><u>Jingbo Zhou&dagger;</u></strong>, Lecheng Zhang, Zhangyang Gao, Bozhen Hu, Cheng Tan, Wenjie Du, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="De novo Peptide Sequencing">
  <div class='paper-box-image'>
    <span class="conference-label">AAAI 2026</span>
    <img src="../images/aaai26/diffnovo.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>Regressor-guided Diffusion Model for <em>De Novo</em> Peptide Sequencing with Explicit Mass Control</strong></a></p>
    <p>Shaorong Chen, <strong><u>Jingbo Zhou</u></strong>, Jun Xia</p>
  </div>
</div>


<div class='paper-box' data-author-role="cofirst" data-domain="De novo Peptide Sequencing">
  <div class='paper-box-image'>
    <span class="conference-label">IJCAI 2025</span>
    <img src="../images/ijcai25/NovoSurvey.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>A comprehensive and systematic review for deep learning-based de novo peptide sequencing</strong></a></p>
    <p>Jun Xia&dagger;, <strong><u>Jingbo Zhou&dagger;</u></strong>, Shaorong Chen&dagger;, Tianze Ling&dagger;, Stan Z. Li</p>
  </div>
</div>


<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">AAAI 2026</span>
    <img src="../images/aaai26/mergedna.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>MergeDNA: Context-aware Genome Modeling with Dynamic Tokenization through Token Merging</strong></a></p>
    <p>Siyuan Li, Zicheng Liu, Kai Yu, Chang Yu, <strong><u>Jingbo Zhou</u></strong>, Anna Wang, Qirong Yang, yucheng guo, Xiaoming Zhang, Stan Z. Li</p><br>🔥 AAAI 2026 Oral Presentation
  </div>
</div>



<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">ICLR 2026</span>
    <img src="../images/iclr26/cdbridge.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>CDBridge: A Cross-omics Post-training Bridge Strategy for Context-aware Biological Modeling</strong></a></p>
    <p>Chang Yu, Siyuan Li, Zicheng Liu,  <strong><u>Jingbo Zhou</u></strong>, Xianglong Guo, Kai Yu,Yuqing Zhou, Ken Li, Zelin Zang, Zhen Lei, Stan Z. Li </p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">NeurIPS 2025</span>
    <img src="../images/nips25/pres.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://openreview.net/forum?id=A5O41ntKjk"><strong>PRESCRIBE: Predicting Single-Cell Responses with Bayesian Estimation</strong></a></p>
    <p>Jiabei Cheng, Changxi Chi, <strong><u>Jingbo Zhou</u></strong>, Hongyi Xin, Jun Xia</p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">ICLR 2026</span>
    <img src="../images/iclr26/dolories.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>Doloris: Dual Conditional Diffusion Implicit Bridges with Sparsity Masking Strategy for Unpaired Single-Cell Perturbation Estimation</strong></a></p>
    <p>Changxi Chi, Jun Xia, Yufei Huang, Zhuoli Ouyang, Cheng Tan, Yunfan Liu, <strong><u>Jingbo Zhou</u></strong>,  Chang Yu, Liangyu Yuan, Siyuan Li, Zelin Zang, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">IJCAI 2025</span>
    <img src="../images/ijcai25/Grape.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>GRAPE: Heterogeneous Graph Representation Learning for Genetic Perturbation with Coding and Non-Coding Biotype</strong></a></p>
    <p>Changxi Chi, Xia Jun, <strong><u>Jingbo Zhou</u></strong>, Jiabei Cheng, Chang Yu, Stan Z. Li</p>
  </div>
</div>


<div class='paper-box' data-author-role="coauthor" data-domain="Graph Neural Networks">
  <div class='paper-box-image'>
    <span class="conference-label">IEEE TKDE</span>
    <img src="../images/preprint/NodeReg.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>Mitigating Imbalance and Distribution Shift in Node Classification via Norm Consistency</strong></a></p>
    <p>Shenzhi Yang, Jun Xia, <strong><u>Jingbo Zhou</u></strong>, Xingkai Yao, Xiaofang Zhang</p>
  </div>
</div>


<div class='paper-box' data-author-role="coauthor" data-domain="Video">
  <div class='paper-box-image'>
    <span class="conference-label">ICLR 2026</span>
    <img src="../images/iclr26/steinsgate.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>SteinsGate: Adding Causality to Diffusions for Long Video Generation via Path Integral</strong></a></p>
    <p>Yufei Huang, Liangyu Yuan, Changxi Chi, Yunfan Liu, Cheng Tan, Siyuan Li,
 <strong><u>Jingbo Zhou</u></strong>, Haitao Lin, Chang Yu, Stan Z. Li  </p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">Pattern Recognition</span>
    <img src="../images/pr/vitamol.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://www.sciencedirect.com/science/article/abs/pii/S0031320326002840"><strong>VitaMol: Lightweight Molecular Modality Expansion in Discrete Space for Multi-Task Transfer Learning</strong></a></p>
    <p>Yunfan Liu, Zhifeng Gao, Lirong Wu, <strong><u>Jingbo Zhou</u></strong>, Tongyue Xu, Cheng Tan, Yufei Huang, Changxi Chi, Chang Yu, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="cofirst" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">KDD 2026</span>
    <img src="../images/kdd26/scTranslation.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>scTranslation: A Comprehensive Benchmark for Single-Cell Multi-Omics Modality Translation</strong></a></p>
    <p>Jiabei Cheng&dagger;, <strong><u>Jingbo Zhou&dagger;</u></strong>, Jun Xia, Changkai Li, Zhen Lei, Chang Yu, Stan Z. Li</p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="De novo Peptide Sequencing">
  <div class='paper-box-image'>
    <span class="conference-label">KDD 2026</span>
    <img src="../images/kdd26/memnovo.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>MemNovo: Look Back at the Spectrum for Balanced De Novo Peptide Sequencing from Mass Spectrometry</strong></a></p>
    <p>Dongxin Lyu, <strong><u>Jingbo Zhou</u></strong>, Hongxin Xiang, Yuqiang Li, Jun Xia</p>
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">KDD 2026</span>
    <img src="../images/kdd26/scHelix.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>scHelix: Asymmetric Dual-Stream Integration via Explicit Gene-Level Disentanglement</strong></a></p>
    <p>Xichen Yan, Zelin Zang, Changxi Chi, <strong><u>Jingbo Zhou</u></strong>, Chang Yu, Jinlin Wu, Shenghui Cheng, Fuji Yang, Jiebo Luo, Zhen Lei, Stan Z. Li</p> <br>🔥 KDD 2026 Oral Presentation
  </div>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">ICML 2026</span>
    <img src="../images/icml26/GFG.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>Geometric Flow Grounding: A Unified Manifold Decoupling Framework for Dynamics Discovery and Verification</strong></a></p>
    <p>Chang Yu, Yuxuan Luo, Yixuan Du, Yuqing Zhou, Siyuan Li, <strong><u>Jingbo Zhou</u></strong>, Jiawei Jiang, Zhen Lei, Stan Z. Li</p> 🔥 ICML 2026 Oral Presentation
  </div> <br>
</div>

<div class='paper-box' data-author-role="coauthor" data-domain="AI Virtual Cell">
  <div class='paper-box-image'>
    <span class="conference-label">ICML 2026</span>
    <img src="../images/icml26/HDTree.png" alt="sym" width="100%">
  </div>
  <div class='paper-box-text'>
    <p><a href="https://github.com/jingbo02/jingbo02.github.io"><strong>HDTree: Generative Modeling of Cellular Hierarchies for Robust Lineage Inference</strong></a></p>
    <p>Zelin Zang, WenZhe Li, Yongjie Xu, Chang Yu, Changxi Chi, <strong><u>Jingbo Zhou</u></strong>, Zhen Lei, Stan Z. Li</p>
  </div>
</div>

<script>
(function () {
  const buttons = Array.from(document.querySelectorAll('.pub-filter__btn'));
  const cards = Array.from(document.querySelectorAll('.paper-box'));
  const counter = document.querySelector('.pub-filter__count');
  const TOTAL = cards.length;

  function normalizeDomains(domStr) {
    return (domStr || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  }
  const ROLE_RANK = { first: 0, cofirst: 1, coauthor: 2 };
  function roleRank(card) {
    const role = card.dataset.authorRole;
    return role in ROLE_RANK ? ROLE_RANK[role] : 3;
  }
  function applyOrder(filter) {
    if (filter.toLowerCase() !== 'all' || !cards.length) return;
    const parent = cards[0].parentNode;
    const anchor = document.createComment('author-role-anchor');
    parent.insertBefore(anchor, cards[0]);
    cards.slice()
      .sort((a, b) => roleRank(a) - roleRank(b))
      .forEach(card => parent.insertBefore(card, anchor));
    anchor.remove();
  }
  function applyFilter(filter) {
    const key = filter.toLowerCase();
    applyOrder(filter);
    let visible = 0;
    cards.forEach(card => {
      const domains = normalizeDomains(card.getAttribute('data-domain'));
      const match = key === 'all' || domains.includes(key);
      card.classList.toggle('is-hidden', !match);
      if (match) visible++;
    });
    buttons.forEach(btn => {
      const active = btn.dataset.filter.toLowerCase() === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (counter) counter.textContent = `${visible}/${TOTAL}`;
  }
  function initFromURL() {
    const params = new URLSearchParams(location.search);
    const domain = params.get('domain');
    if (!domain) return null;
    const candidate = buttons.find(b => b.dataset.filter.toLowerCase() === domain.toLowerCase());
    if (candidate) {applyFilter(candidate.dataset.filter);return candidate.dataset.filter;}
    return null;
  }
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      applyFilter(f);
      const url = new URL(location.href);
      if (f.toLowerCase() === 'all') url.searchParams.delete('domain');
      else url.searchParams.set('domain', f);
      history.replaceState(null, '', url.toString());
    });
  });
  const synced = initFromURL();
  if (!synced) applyFilter('all');
})();
</script>
