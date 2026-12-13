<section id="publications" class="section-card">
  <h2 id="-publications" class="section-title">
    <span class="section-title-left">📃 Publications</span>
    <span class="section-sub">&dagger; Equal Contribution</span>
  </h2>

  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-num">21</div>
      <div class="stat-label">CCF-A &amp; Nature Portfolio</div>
      <div class="stat-chips">
        <span class="stat-chip"><strong>4</strong> First author</span>
        <span class="stat-chip"><strong>4</strong> Co-first author</span>
        <span class="stat-chip"><strong>13</strong> Co-author</span>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-num">5</div>
      <div class="stat-label">SCI-Q1 / CCF-A WS / CCF-B</div>
      <div class="stat-chips">
        <span class="stat-chip"><strong>2</strong> Co-first author</span>
        <span class="stat-chip"><strong>3</strong> Co-author</span>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-num" id="total_cit">111</div>
      <div class="stat-label">Citations</div>
      <div class="stat-sub">Google Scholar</div>
    </div>
    <div class="stat-card">
      <div class="stat-num">3</div>
      <div class="stat-label"><span class='rainbow-spotlight'>ORAL</span></div>
      <div class="stat-sub">ICML, AAAI, KDD</div>
    </div>
  </div>

  <div class="filter-bar" hidden>
    <div class="filter-group" role="group" aria-label="Filter by domain">
      <button class="filter-pill is-active" data-domain-filter="all">All</button>
      <button class="filter-pill" data-domain-filter="De novo Peptide Sequencing">De novo Peptide Sequencing</button>
      <button class="filter-pill" data-domain-filter="Graph Neural Networks">Graph Neural Networks</button>
      <button class="filter-pill" data-domain-filter="AI Virtual Cell">AI Virtual Cell</button>
      <button class="filter-pill" data-domain-filter="Video">Video</button>
    </div>
    <div class="filter-right">
      <div class="role-switch" role="group" aria-label="Filter by author role">
        <button class="role-seg is-active" data-role-filter="all">All Roles</button>
        <button class="role-seg" data-role-filter="lead">First / Co-first</button>
      </div>
      <span class="pub-counter" id="pub-count" aria-live="polite"></span>
    </div>
  </div>

  <p class="pub-empty" hidden>No results match both filters.</p>
  <div id="pub-list">
    {% include publication.html
       role="first"
       domain="AI Virtual Cell"
       venue="KDD 2027"
       image="images/kdd27/VirtualCeLLM.png"
       title="VirtualCeLLM: A Comprehensive Benchmark for Large Language Models in Cellular Biology"
       authors="<span class='me'>Jingbo Zhou</span>, Chang Yu, Zhongqi Wang, Mutian Hong, Zhuoli Ouyang, Jun Xia, Cheng Tan, Zhen Lei, Stan Z. Li"
    %}

    {% include publication.html
       role="first"
       domain="De novo Peptide Sequencing"
       venue="NeurIPS 2024"
       image="images/nips24/novobench.png"
       title="NovoBench: Benchmarking Deep Learning-based <em>De Novo</em> Sequencing Methods in Proteomics"
       authors="<span class='me'>Jingbo Zhou&dagger;</span>, Shaorong Chen&dagger;, Jun Xia&dagger;, Sizhe Liu, Tianze Ling, Wenjie Du, Yue Liu, Jianwei Yin, Stan Z. Li"
       url="https://arxiv.org/abs/2406.11906"
    %}

    {% include publication.html
       role="first"
       domain="Graph Neural Networks"
       venue="WWW 2026"
       image="images/www26/vecformer.png"
       title="VecFormer: Towards Efficient and Generalizable Graph Transformer with Graph Token Attention"
       authors="<span class='me'>Jingbo Zhou&dagger;</span>, Jun Xia&dagger;, Chang Yu&dagger;, Siyuan Li, Yunfan Liu, Wenjun Wang, Yufei Huang, Changxi Chi, Mutian Hong, Zhuoli Ouyang, Shu Wang, Zhongqi Wang, Xingyu Wu, Stan Z. Li"
    %}

    {% include publication.html
       role="first"
       domain="Graph Neural Networks"
       venue="NeurIPS 2024"
       image="images/nips24/psnr.png"
       title="Deep Graph Neural Networks via Posteriori-Sampling-based Node-Adaptative Residual Module"
       authors="<span class='me'>Jingbo Zhou&dagger;</span>, Yixuan Du&dagger;, Ruqiong Zhang&dagger;, Jun Xia, Zhizhi Yu, Zelin Zang, Di Jin, Carl Yang, Rui Zhang, Stan Z. Li"
       url="https://neurips.cc/virtual/2024/poster/94864"
    %}

    {% include publication.html
       role="cofirst"
       domain="AI Virtual Cell"
       venue="ICML 2026 Workshop"
       image="images/preprint/VCWM.png"
       title="What Makes a Virtual Cell a World Model? Three Gaps, Three Experiments, and a Roadmap"
       authors="<strong>VCWorldModel Team</strong>"
       url="https://www.researchsquare.com/article/rs-10404367/v1"
    %}

    {% include publication.html
       role="cofirst"
       domain="De novo Peptide Sequencing"
       venue="NeurIPS 2024"
       image="images/nips24/adanovo.PNG"
       title="AdaNovo: Adaptive <em>De Novo</em> Peptide Sequencing with Conditional Mutual Information"
       authors="Jun Xia&dagger;, Shaorong Chen&dagger;, <span class='me'>Jingbo Zhou&dagger;</span>, Xiaojun Shan, Wenjie Du, Zhangyang Gao, Cheng Tan, Bozhen Hu, Jiangbin Zheng, Stan Z. Li"
       url="https://arxiv.org/abs/2403.07013"
    %}

    {% include publication.html
       role="cofirst"
       domain="De novo Peptide Sequencing"
       venue="ICLR 2025"
       image="images/nips24/searchnovo.PNG"
       title="Bridging the Gap between Database Search and <em>De Novo</em> Peptide Sequencing with SearchNovo"
       authors="Jun Xia&dagger;, Sizhe Liu&dagger;, <span class='me'>Jingbo Zhou&dagger;</span>, Shaorong Chen, hongxin xiang, Zicheng Liu, Yue Liu, Stan Z. Li"
       award="NeurIPS 2024 AIDrugX Spotlight"
       url="https://openreview.net/pdf?id=MfphfLFhD4"
    %}

    {% include publication.html
       role="cofirst"
       domain="De novo Peptide Sequencing"
       venue="ICLR 2025"
       image="images/iclr25/ReNovo.png"
       title="ReNovo: Retrieval-Based <em>De Novo</em> Mass Spectrometry Peptide Sequencing"
       authors="Shaorong Chen&dagger;, Jun Xia&dagger;, <span class='me'>Jingbo Zhou&dagger;</span>, Lecheng Zhang, Zhangyang Gao, Bozhen Hu, Cheng Tan, Wenjie Du, Stan Z. Li"
       url="https://openreview.net/forum?id=uQnvYP7yX9"
    %}

    {% include publication.html
       role="cofirst"
       domain="De novo Peptide Sequencing"
       venue="IJCAI 2025"
       image="images/ijcai25/NovoSurvey.png"
       title="A comprehensive and systematic review for deep learning-based de novo peptide sequencing"
       authors="Jun Xia&dagger;, <span class='me'>Jingbo Zhou&dagger;</span>, Shaorong Chen&dagger;, Tianze Ling&dagger;, Stan Z. Li"
    %}

    {% include publication.html
       role="cofirst"
       domain="AI Virtual Cell"
       venue="KDD 2026"
       image="images/kdd26/scTranslation.png"
       title="scTranslation: A Comprehensive Benchmark for Single-Cell Multi-Omics Modality Translation"
       authors="Jiabei Cheng&dagger;, <span class='me'>Jingbo Zhou&dagger;</span>, Jun Xia, Changkai Li, Zhen Lei, Chang Yu, Stan Z. Li"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="Nature Communications"
       image="images/natcomm26/rnavirus.png"
       title="Deep learning coupled with scalable domain-specific structural validation expands RNA virus discovery from metatranscriptomes"
       authors="Gaoyang Luo, Zelin Zang, Ling Yuan, <span class='me'>Jingbo Zhou</span>, Ao Dong, Yufei Huang, Stan Z. Li, Feng Ju"
       url="https://www.nature.com/articles/s41467-026-77183-y"
    %}

    {% include publication.html
       role="coauthor"
       domain="Graph Neural Networks"
       venue="NeurIPS 2026"
       image="images/nips26/lorec.png"
       title="LoReC: Rethinking Large Language Models for Graph Data Analysis"
       authors="Hongyu Zhan, Qixin Wang, Yusen Tan, Haitao Yu, <span class='me'>Jingbo Zhou</span>, Shuai Chen, Jia Li, Xiao Tan, Jun Xia"
       url="https://arxiv.org/abs/2604.17897"
    %}

    {% include publication.html
       role="coauthor"
       domain="Graph Neural Networks"
       venue="Pattern Recognition"
       image="images/pr/graph_teachers.png"
       title="Graph Transformers and Graph Neural Networks Are Good Teachers for Each Other"
       authors="Yunfan Liu, Lirong Wu, Zihan Liu, Yufei Huang, <span class='me'>Jingbo Zhou</span>, Changxi Chi, Shaorong Chen, Chang Yu, Stan Z. Li"
       url="https://doi.org/10.2139/ssrn.6795461"
    %}

    {% include publication.html
       role="coauthor"
       domain="De novo Peptide Sequencing"
       venue="AAAI 2026"
       image="images/aaai26/diffnovo.png"
       title="Regressor-guided Diffusion Model for <em>De Novo</em> Peptide Sequencing with Explicit Mass Control"
       authors="Shaorong Chen, <span class='me'>Jingbo Zhou</span>, Jun Xia"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="AAAI 2026"
       image="images/aaai26/mergedna.png"
       title="MergeDNA: Context-aware Genome Modeling with Dynamic Tokenization through Token Merging"
       authors="Siyuan Li, Zicheng Liu, Kai Yu, Chang Yu, <span class='me'>Jingbo Zhou</span>, Anna Wang, Qirong Yang, yucheng guo, Xiaoming Zhang, Stan Z. Li"
       award="AAAI 2026 Oral Presentation"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="ICLR 2026"
       image="images/iclr26/cdbridge.png"
       title="CDBridge: A Cross-omics Post-training Bridge Strategy for Context-aware Biological Modeling"
       authors="Chang Yu, Siyuan Li, Zicheng Liu, <span class='me'>Jingbo Zhou</span>, Xianglong Guo, Kai Yu,Yuqing Zhou, Ken Li, Zelin Zang, Zhen Lei, Stan Z. Li"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="NeurIPS 2025"
       image="images/nips25/pres.png"
       title="PRESCRIBE: Predicting Single-Cell Responses with Bayesian Estimation"
       authors="Jiabei Cheng, Changxi Chi, <span class='me'>Jingbo Zhou</span>, Hongyi Xin, Jun Xia"
       url="https://openreview.net/forum?id=A5O41ntKjk"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="ICLR 2026"
       image="images/iclr26/dolories.png"
       title="Doloris: Dual Conditional Diffusion Implicit Bridges with Sparsity Masking Strategy for Unpaired Single-Cell Perturbation Estimation"
       authors="Changxi Chi, Jun Xia, Yufei Huang, Zhuoli Ouyang, Cheng Tan, Yunfan Liu, <span class='me'>Jingbo Zhou</span>, Chang Yu, Liangyu Yuan, Siyuan Li, Zelin Zang, Stan Z. Li"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="IJCAI 2025"
       image="images/ijcai25/Grape.png"
       title="GRAPE: Heterogeneous Graph Representation Learning for Genetic Perturbation with Coding and Non-Coding Biotype"
       authors="Changxi Chi, Xia Jun, <span class='me'>Jingbo Zhou</span>, Jiabei Cheng, Chang Yu, Stan Z. Li"
    %}

    {% include publication.html
       role="coauthor"
       domain="Graph Neural Networks"
       venue="IEEE TKDE"
       image="images/preprint/NodeReg.png"
       title="Mitigating Imbalance and Distribution Shift in Node Classification via Norm Consistency"
       authors="Shenzhi Yang, Jun Xia, <span class='me'>Jingbo Zhou</span>, Xingkai Yao, Xiaofang Zhang"
    %}

    {% include publication.html
       role="coauthor"
       domain="Video"
       venue="ICLR 2026"
       image="images/iclr26/steinsgate.png"
       title="SteinsGate: Adding Causality to Diffusions for Long Video Generation via Path Integral"
       authors="Yufei Huang, Liangyu Yuan, Changxi Chi, Yunfan Liu, Cheng Tan, Siyuan Li, <span class='me'>Jingbo Zhou</span>, Haitao Lin, Chang Yu, Stan Z. Li"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="Pattern Recognition"
       image="images/pr/vitamol.png"
       title="VitaMol: Lightweight Molecular Modality Expansion in Discrete Space for Multi-Task Transfer Learning"
       authors="Yunfan Liu, Zhifeng Gao, Lirong Wu, <span class='me'>Jingbo Zhou</span>, Tongyue Xu, Cheng Tan, Yufei Huang, Changxi Chi, Chang Yu, Stan Z. Li"
       url="https://www.sciencedirect.com/science/article/abs/pii/S0031320326002840"
    %}

    {% include publication.html
       role="coauthor"
       domain="De novo Peptide Sequencing"
       venue="KDD 2026"
       image="images/kdd26/memnovo.png"
       title="MemNovo: Look Back at the Spectrum for Balanced De Novo Peptide Sequencing from Mass Spectrometry"
       authors="Dongxin Lyu, <span class='me'>Jingbo Zhou</span>, Hongxin Xiang, Yuqiang Li, Jun Xia"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="KDD 2026"
       image="images/kdd26/scHelix.png"
       title="scHelix: Asymmetric Dual-Stream Integration via Explicit Gene-Level Disentanglement"
       authors="Xichen Yan, Zelin Zang, Changxi Chi, <span class='me'>Jingbo Zhou</span>, Chang Yu, Jinlin Wu, Shenghui Cheng, Fuji Yang, Jiebo Luo, Zhen Lei, Stan Z. Li"
       award="KDD 2026 Oral Presentation"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="ICML 2026"
       image="images/icml26/GFG.png"
       title="Geometric Flow Grounding: A Unified Manifold Decoupling Framework for Dynamics Discovery and Verification"
       authors="Chang Yu, Yuxuan Luo, Yixuan Du, Yuqing Zhou, Siyuan Li, <span class='me'>Jingbo Zhou</span>, Jiawei Jiang, Zhen Lei, Stan Z. Li"
       award="ICML 2026 Oral Presentation"
    %}

    {% include publication.html
       role="coauthor"
       domain="AI Virtual Cell"
       venue="ICML 2026"
       image="images/icml26/HDTree.png"
       title="HDTree: Generative Modeling of Cellular Hierarchies for Robust Lineage Inference"
       authors="Zelin Zang, WenZhe Li, Yongjie Xu, Chang Yu, Changxi Chi, <span class='me'>Jingbo Zhou</span>, Zhen Lei, Stan Z. Li"
    %}
  </div>
</section>
