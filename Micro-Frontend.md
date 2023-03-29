什么是微前端？
由多个团队维护的巨体单页应用，由于应用功能庞大而难以维护。微前端是将一个网页或者web app看作由各个团队独立维护的功能模块的组合，每个团队有完全隔离的作用域。
旧
![](https://micro-frontends.org/ressources/diagrams/organisational/monolith-frontback-microservices.png)
新
![](https://micro-frontends.org/ressources/diagrams/organisational/verticals-headline.png)

微前端的特性
1. 技术栈独立
2. 代码独立，既不依赖彼此的开发环境，也不依赖彼此的状态管理或者全局变量
3. 添加团队特定前缀，防止命名冲突
4. 更推荐使用原生浏览器通信事件而非自定义PusSub
5. 关注用户体验，构建渐进增强式网页

需要解决的问题
1. 隔离JS作用域
2. 避免CSS样式冲突
3. 按需加载资源
4. 各模块间的资源共享
5. 获取数据的流程
6. 加载状态管理

微前端官方网站：https://micro-frontends.org/

