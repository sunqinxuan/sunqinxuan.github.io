---
layout: archive
title: "简历"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

<br/>

## 个人信息

* **出生年月**：1991.01　　**英语**：CET-6（573 分）　　**GitHub**：[sunqinxuan](https://github.com/sunqinxuan)

## 教育背景

* **南开大学** · 控制科学与工程 博士　2016.09 – 2021.06
* **南开大学** · 控制科学与工程 硕士　2013.09 – 2016.06
* **北京航空航天大学** · 电子信息工程 学士　2009.09 – 2013.06

## 工作经历

### 之江实验室 · 新型计算传感与智能处理研究中心 — 高级研究专员（2022.09 – 至今）

**面向 XXX 的矢量地磁匹配导航技术研究**（PNT 重大方向重点项目）

* **“载体磁干扰补偿”课题负责人（课题经费 890 万）**：负责六人课题团队，攻关载体舱内磁干扰模型构建、高精度智能补偿方法与矢量磁强计标定等问题；作为课题负责人参与总体项目申报与论证，组织并推进课题相关研发与试验工作
* **载体舱内矢量磁干扰补偿方法研究**：独立研究并开发基于椭球误差模型的三轴捷联传感器空间配准与定姿方法，实现三轴磁强计与惯导系统的精确标定与补偿，投稿《导航定位与授时》“地磁导航”专刊
* **课题测试方案论证与结题验收**：组织课题测试方案论证、测试大纲拟制与测试报告撰写；在彩虹 CH-4 无人机上完成课题验收，达到 nT 级补偿精度

**惯性/卫星/视觉组合导航系统**（ZF 信息系统局预研项目）

* **项目论证与申报**：参与项目申报，负责“高精度惯性测量技术”研究课题申报书撰写，完成惯性导航需求分析与指标体系论证
* **高精度惯性导航技术研究**：完成高精度惯性器件标定技术与捷联惯性导航算法的设计与实现，并在组合导航原型系统上完成测试与验证；开展旋转调制技术前沿理论研究，完成技术方案设计与验证
* **系统集成与测试**：参与导航系统集成及吊舱安装方案论证；基于清华大学自研惯性微模组器件，完成高精度惯性导航算法验证

**地外探测无人系统自主智能精准感知与操控**（科技创新 2030“新一代人工智能”重大项目）

* **地外环境多相机在线标定算法**：针对地外探测无人系统多传感器空间同步问题，独立完成地外环境下基于边缘特征的 ToF 相机与 RGB 相机在线标定算法设计与开发，并在月球无人车上完成验证，实现基于在线观测数据的标定参数自适应调整
* **双目相机稠密点云精配准**：面向三维稠密点云恢复问题，完成基于 Generalized-ICP 算法的双目相机稠密点云精配准，对传感器位姿与三维点云结构之间的约束关系建模，进一步提升三维稠密点云恢复精度

### 国汽（北京）智能网联汽车研究院有限公司 — 算法高级工程师（2021.08 – 2022.08）

**面向自主泊车应用的语义 SLAM 算法研发**

* **语义线段拟合与配准**：设计并实现基于局部线性度和区域增长的语义线段拟合与配准算法，完成高层特征参数化，实现特定场景下语义信息的有效提取与匹配
* **高精度语义标线配准算法**：针对停车场和道路场景的语义标线特征配准问题，提出 Semantic-GICP 算法，对语义标线的特定协方差特性建模，大幅提高自主泊车场景下的定位与建图精度
* **视觉里程计定位退化的判定**：通过对优化目标函数的 Hessian 矩阵进行分析，判定定位退化的方向与大小并实时输出判定结果

**面向辅助驾驶应用的鱼眼相机环视拼接算法研发**

* **环视鱼眼相机内外参标定**：设计并实现基于 OpenCV fisheye 模型的鱼眼相机内参标定与基于 AprilTag 的相机-车体外参标定
* **鱼眼相机环视图像拼接**：设计并实现鱼眼相机环视图像拼接方案，提出自适应 IPM 算法，对车辆因减速带等引起的颠簸状态进行补偿
* **地下停车场及道路场景测试**：在标定间完成环视鱼眼相机内外参标定后，于地下停车场与道路场景完成环视拼接方法的测试与应用

## 科研经历

**科研成果**

* **基于多假设框架的面-线多模态特征混合关联**：基于传感器观测模型，充分考虑测量数据不确定性的影响，提出几何特征参数的概率拟合算法，使不确定性小的数据点在参数拟合中产生更大影响；根据几何特征对位姿求解的约束情况，对假设树进行增量式构建和剪枝，实现面-线特征混合关联与传感器位姿估计。相关成果发表于 *IEEE Transactions on Instrumentation and Measurement*
* **基于面-线多模态特征自适应融合的视觉里程计**：在平面参数空间中对平面进行投影，利用分层统计网格结构组织空间数据并自顶而下搜索，实现平面提取；针对平面特征无法完全约束 6DoF 相机位姿导致的求解退化，提出基于平面和直线自适应融合的 RGB-D 相机 6DoF 位姿估计方法。相关成果发表于 *IEEE/ASME Transactions on Mechatronics* 与《自动化学报》
* **基于面-线-点多模态特征双层自适应融合的 SLAM**：基于传感器观测模型提出不确定性加权的概率拟合算法，提高拟合精度与位姿估计准确性；针对多模态几何特征对运动估计的约束进行定量求解，显式表示可被特征完全约束的位姿子空间并定量描述约束强度；在约束分析基础上对参与位姿解算的特征自适应加权，实现多模态特征自适应融合。相关成果发表于 *IEEE Transactions on Automation Science and Engineering*

**参与项目**

* **机器人模块化单元技术**（863 计划课题，2012AA041403）：独立完成基于 ICP 扫描匹配与图优化方法的 Kinect 室内环境定位与建图系统开发，参与课题验收工作，达到厘米级地图匹配精度的验收标准
* **面向运动捕捉应用的虚拟模型空间距离计算系统**（863 计划课题，2013AA041102）：独立完成基于 GJK 算法的物体最近距离计算方法，并集成到 Unity3D 中，实现虚拟模型空间距离的实时估计；相关技术申请发明专利 2 项

## 发表论文

  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

**其他合作论文**

* J. Yuan, S. Zhu, K. Tang, **Q. Sun**. ORB-TEDM: An RGB-D SLAM Approach Fusing ORB Triangulation Estimates and Depth Measurements. *IEEE Transactions on Instrumentation and Measurement*, 2022.
* J. Yuan, W. Zhu, X. Dong, F. Sun, X. Zhang, **Q. Sun**, Y. Huang. A Novel Approach to Image-Sequence-Based Mobile Robot Place Recognition. *IEEE Transactions on Systems, Man, and Cybernetics: Systems*, 2019, 51(9): 5377-5391.
* J. Yuan, S. Zhang, **Q. Sun**, G. Liu, J. Cai. Laser-Based Intersection-Aware Human Following With a Mobile Robot in Indoor Environments. *IEEE Transactions on Systems, Man, and Cybernetics: Systems*, 51(1): 354-369.
* J. Yuan, J. Cai, X. Zhang, **Q. Sun**, F. Sun, W. Zhu. Fusing Skeleton Recognition With Face-TLD for Human Following of Mobile Service Robots. *IEEE Transactions on Systems, Man, and Cybernetics: Systems*, 2021, 51(5): 2963-2979.
* 苑晶, 刘钢墩, **孙沁璇**. 激光与单目视觉融合的移动机器人运动目标跟踪. *控制理论与应用*, 2016, 33(2): 196-204.
* Y. Gong, J. Yuan, F. Sun, **Q. Sun**, W. Zhu, X. Zhang. Adaptive Soft Encoding: A General Unsupervised Feature Aggregation Method for Place Recognition. *IEEE Transactions on Instrumentation and Measurement*, 2023, 72: 1-15.
* Y. Gao, J. Yuan, J. Jiang, **Q. Sun**, X. Zhang. VIDO: A Robust and Consistent Monocular Visual-Inertial-Depth Odometry. *IEEE Transactions on Intelligent Transportation Systems*, 2023, 24(3): 2976-2992.
* Y. Gong, F. Sun, J. Yuan, W. Zhu, **Q. Sun**. A two-level framework for place recognition with 3D LiDAR based on spatial relation graph. *Pattern Recognition*, 2021, 120: 108-171.
* S. Yang, **Q. Sun**, X. Dong, J. Yuan. A Novel SLAM Method Using Wi-Fi Signal Strength and RGB-D Images. *IEEE CYBER*, 2018: 540-545.
* X. Dong, J. Yuan, F. Sun, **Q. Sun**, Y. Huang. Image-Sequence-Based Mobile Robot Localization. *IEEE CYBER*, 2018: 192-197.
* K. Tang, J. Yuan, **Q. Sun**, X. Zhang, H. Gao. An Improved ORB-SLAM2 With Refined Depth Estimation. *IEEE RCAR*, 2019: 885-889.

## 发明专利

* 一种点云数据的识别方法、装置、存储介质及电子设备（授权），CN118053153B，2024.07.05
* 一种无监督的高精矢量地图元素异常检测方法（授权），CN118053052B，2024.06.28
* 一种基于感知信息融合的路径导航方法、装置及电子设备（授权），CN117870696B，2024.05.24
* 一种位姿估计方法、装置、存储介质及电子设备（公开），CN117635708A，2024.03.01
* 基于矢量数据的地磁导航方法、装置以及电子设备（公开），CN117213472A，2023.12.12
* 一种图像的配准方法、装置、存储介质及电子设备（公开），CN116258753A，2023.06.13
* 基于线段阴影的深度相机视觉里程测量方法（授权），CN111275764B，2023.05.16
* 基于 ESN 神经网络的移动机器人场景识别方法（授权），CN108256463B，2022.01.04
* 一种虚拟现实仿真中物体表面间最小距离的快速计算方法（公开），CN104462764A，2015.03.25

## 获奖情况

* 2010.10　北京航空航天大学大学生物理竞赛 二等奖
* 2011.05　全国大学生英语竞赛 三等奖
* 2011.05　北京航空航天大学第 21 届冯如杯学生学术科技作品竞赛 三等奖
* 2011.06　富士通杯北航第七届电子创新大赛 三等奖
* 2012.05　北京航空航天大学第 22 届冯如杯学生学术科技作品竞赛 三等奖
* 2012.05　北京航空航天大学第八届电子创新大赛 二等奖
* 2012.06　北京市大学生电子设计竞赛 三等奖
* 2012.12　北京航空航天大学 2011-2012 学年社会工作优秀奖学金 二等奖
* 2012.12　北京航空航天大学 2011-2012 学年科技竞赛优秀奖学金 三等奖
